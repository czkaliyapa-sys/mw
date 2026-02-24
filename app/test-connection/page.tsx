"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, AlertCircle, RefreshCw, Database } from "lucide-react"

interface TestResult {
  status: "pass" | "fail" | "warning"
  message?: string
  value?: string
  data?: any
  error?: string
  details?: string
  path?: string
}

interface ConnectionTestResponse {
  timestamp: string
  tests: {
    php_version?: TestResult
    db_connection?: TestResult
    database_exists?: TestResult
    users_table?: TestResult
    sample_user?: TestResult
    config_file?: TestResult
    auth_api?: TestResult
  }
}

export default function TestConnectionPage() {
  const [testResults, setTestResults] = useState<ConnectionTestResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const API_BASE = "https://sparkle-pro.co.uk/mwproduce"

  const runTests = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE}/test-connection.php`)
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`)
      const data = await res.json()
      setTestResults(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    runTests()
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pass":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "fail":
        return <XCircle className="h-5 w-5 text-red-600" />
      case "warning":
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pass":
        return <Badge className="bg-green-100 text-green-800">Pass</Badge>
      case "fail":
        return <Badge className="bg-red-100 text-red-800">Fail</Badge>
      case "warning":
        return <Badge className="bg-yellow-100 text-yellow-800">Warning</Badge>
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Backend Connection Test</h1>
            <p className="text-muted-foreground">Test database and API connectivity</p>
          </div>
          <Button onClick={runTests} disabled={loading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            {loading ? "Testing..." : "Run Tests"}
          </Button>
        </div>

        {error && (
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-800">
                <XCircle className="h-5 w-5" />
                Connection Error
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-red-700">{error}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                Make sure the backend files are uploaded to: {API_BASE}
              </p>
            </CardContent>
          </Card>
        )}

        {testResults && (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Test Results
                </CardTitle>
                <CardDescription>Last tested: {testResults.timestamp}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(testResults.tests).map(([key, result]) => (
                  <div key={key} className="flex items-start gap-4 rounded-lg border p-4">
                    <div className="mt-0.5">{getStatusIcon(result.status)}</div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium capitalize">
                          {key.replace(/_/g, " ")}
                        </h3>
                        {getStatusBadge(result.status)}
                      </div>
                      {result.message && (
                        <p className="text-sm text-muted-foreground">{result.message}</p>
                      )}
                      {result.value && (
                        <p className="text-sm font-mono text-muted-foreground">
                          Version: {result.value}
                        </p>
                      )}
                      {result.error && (
                        <p className="text-sm text-red-600">{result.error}</p>
                      )}
                      {result.details && (
                        <details className="text-xs text-muted-foreground">
                          <summary className="cursor-pointer">Details</summary>
                          <pre className="mt-2 rounded bg-muted p-2">{result.details}</pre>
                        </details>
                      )}
                      {result.data && (
                        <details className="text-xs">
                          <summary className="cursor-pointer">Sample Data</summary>
                          <pre className="mt-2 rounded bg-muted p-2">
                            {JSON.stringify(result.data, null, 2)}
                          </pre>
                        </details>
                      )}
                      {result.path && (
                        <p className="text-xs font-mono text-muted-foreground">
                          Path: {result.path}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="text-blue-900">Next Steps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-blue-800">
                <p>1. Ensure all backend files are uploaded to the server</p>
                <p>2. Run the database.sql script to create the database schema</p>
                <p>3. Create a test user by registering through the app</p>
                <p>4. Check database credentials in config.php match your server setup</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
