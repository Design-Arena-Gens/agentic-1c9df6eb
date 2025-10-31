'use client'

import { useState } from 'react'
import styles from './page.module.css'

interface Lead {
  id: string
  name: string
  email: string
  company: string
  phone: string
  interest: string
  timestamp: string
}

export default function Home() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    interest: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newLead: Lead = {
      id: Date.now().toString(),
      ...formData,
      timestamp: new Date().toLocaleString()
    }

    setLeads([newLead, ...leads])
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      interest: ''
    })
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const downloadLeads = () => {
    const csv = [
      ['Name', 'Email', 'Company', 'Phone', 'Interest', 'Timestamp'],
      ...leads.map(lead => [lead.name, lead.email, lead.company, lead.phone, lead.interest, lead.timestamp])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `leads-${Date.now()}.csv`
    a.click()
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.hero}>
          <h1 className={styles.title}>Lead Generation Platform</h1>
          <p className={styles.subtitle}>Capture, manage, and grow your customer base</p>
        </div>

        <div className={styles.content}>
          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Capture New Lead</h2>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="company">Company</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Acme Corp"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="interest">Interest Area *</label>
                <select
                  id="interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select an option</option>
                  <option value="Product Demo">Product Demo</option>
                  <option value="Pricing Information">Pricing Information</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Support">Support</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Submit Lead
              </button>

              {submitted && (
                <div className={styles.successMessage}>
                  ✓ Lead captured successfully!
                </div>
              )}
            </form>
          </div>

          <div className={styles.leadsSection}>
            <div className={styles.leadsHeader}>
              <h2 className={styles.sectionTitle}>Captured Leads ({leads.length})</h2>
              {leads.length > 0 && (
                <button onClick={downloadLeads} className={styles.downloadBtn}>
                  Download CSV
                </button>
              )}
            </div>

            <div className={styles.leadsList}>
              {leads.length === 0 ? (
                <div className={styles.emptyState}>
                  <p>No leads yet. Submit the form to capture your first lead!</p>
                </div>
              ) : (
                leads.map(lead => (
                  <div key={lead.id} className={styles.leadCard}>
                    <div className={styles.leadHeader}>
                      <h3>{lead.name}</h3>
                      <span className={styles.timestamp}>{lead.timestamp}</span>
                    </div>
                    <div className={styles.leadDetails}>
                      <p><strong>Email:</strong> {lead.email}</p>
                      {lead.company && <p><strong>Company:</strong> {lead.company}</p>}
                      {lead.phone && <p><strong>Phone:</strong> {lead.phone}</p>}
                      <p><strong>Interest:</strong> {lead.interest}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{leads.length}</div>
            <div className={styles.statLabel}>Total Leads</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>
              {leads.filter(l => l.interest === 'Product Demo').length}
            </div>
            <div className={styles.statLabel}>Demo Requests</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>
              {leads.filter(l => l.company).length}
            </div>
            <div className={styles.statLabel}>Company Leads</div>
          </div>
        </div>
      </div>
    </main>
  )
}
