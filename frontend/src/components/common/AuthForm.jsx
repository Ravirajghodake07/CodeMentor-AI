import { useState } from 'react'

const AuthForm = ({ fields, onSubmit, submitLabel, title, subtitle, error, isPending }) => {
  const [formData, setFormData] = useState(() => Object.fromEntries(fields.map(({ name }) => [name, ''])))

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(formData)
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0A0A0A] px-6 text-[#F4F4F5]">
      <section className="w-full max-w-md rounded-xl border border-[#27272A] bg-[#18181B] p-8">
        <p className="text-sm font-medium text-[#3B82F6]">CodeMentor AI</p>
        <h1 className="mt-3 text-3xl font-semibold">{title}</h1>
        <p className="mt-2 text-sm text-[#A1A1AA]">{subtitle}</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {fields.map(({ label, name, type }) => (
            <label className="block text-sm font-medium" key={name}>
              {label}
              <input className="mt-2 w-full rounded-lg border border-[#27272A] bg-[#0A0A0A] px-3 py-2.5 outline-none transition focus:border-[#3B82F6]" name={name} onChange={handleChange} required type={type} value={formData[name]} />
            </label>
          ))}
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button className="w-full rounded-lg bg-[#3B82F6] px-4 py-2.5 font-medium transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60" disabled={isPending} type="submit">
            {isPending ? 'Please wait…' : submitLabel}
          </button>
        </form>
      </section>
    </main>
  )
}

export default AuthForm
