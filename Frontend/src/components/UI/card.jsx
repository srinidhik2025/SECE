function Card({ className = '', ...props }) {
  return (
    <div
      data-slot="card"
      className={`rounded-xl border border-gray-200 bg-white text-gray-950 shadow-sm ${className}`}
      {...props}
    />
  )
}

function CardHeader({ className = '', ...props }) {
  return (
    <div
      data-slot="card-header"
      className={`flex flex-col gap-1.5 p-6 ${className}`}
      {...props}
    />
  )
}

function CardTitle({ className = '', ...props }) {
  return (
    <h3
      data-slot="card-title"
      className={`text-lg leading-none font-semibold ${className}`}
      {...props}
    />
  )
}

function CardContent({ className = '', ...props }) {
  return (
    <div
      data-slot="card-content"
      className={`p-6 pt-0 ${className}`}
      {...props}
    />
  )
}

export { Card, CardContent, CardHeader, CardTitle }
