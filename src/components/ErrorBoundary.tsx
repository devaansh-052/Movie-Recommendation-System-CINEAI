import React from 'react'

interface Props {
  children: React.ReactNode
  name?: string
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error(`ErrorBoundary [${this.props.name || 'unknown'}]:`, error.message, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '40px',
          textAlign: 'center',
          color: '#EF4444',
          background: 'rgba(239,68,68,0.05)',
          borderRadius: '12px',
          border: '1px solid rgba(239,68,68,0.2)',
          margin: '20px',
          fontFamily: 'monospace',
        }}>
          <h3 style={{ margin: '0 0 8px', fontSize: '16px', fontWeight: 600 }}>Error in {this.props.name || 'section'}</h3>
          <p style={{ margin: 0, fontSize: '13px', color: '#9CA3AF' }}>
            {this.state.error?.message || 'Unknown error'}
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              marginTop: '12px',
              padding: '6px 16px',
              background: '#7C5CFC',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '12px',
            }}
          >
            Retry
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
