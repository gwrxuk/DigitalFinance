import { useState } from 'react'
import './App.css'

interface AnalysisResult {
  company: string;
  risk_score: number;
  risk_level: string;
  analysis: string;
  recommendation: string;
}

function App() {
  const [companyName, setCompanyName] = useState('')
  const [financialData, setFinancialData] = useState('')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch('http://localhost:8000/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          company_name: companyName,
          financial_data: financialData,
        }),
      })

      if (!response.ok) {
        throw new Error('Analysis failed')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>AIDF Credit Intelligence Platform</h1>
      <div className="card">
        <h2>Credit Risk Analysis</h2>
        <div className="form-group">
          <label>Company Name</label>
          <input 
            type="text" 
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Enter company name"
          />
        </div>
        <div className="form-group">
          <label>Financial Data Summary</label>
          <textarea 
            value={financialData}
            onChange={(e) => setFinancialData(e.target.value)}
            placeholder="Enter financial data summary..."
            rows={4}
          />
        </div>
        <button onClick={handleAnalyze} disabled={loading || !companyName}>
          {loading ? 'Analyzing...' : 'Analyze Credit Risk'}
        </button>

        {error && <div className="error">{error}</div>}

        {result && (
          <div className="result">
            <h3>Analysis Result for {result.company}</h3>
            <p><strong>Risk Level:</strong> {result.risk_level} ({result.risk_score}/100)</p>
            <p><strong>Analysis:</strong> {result.analysis}</p>
            <p><strong>Recommendation:</strong> {result.recommendation}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
