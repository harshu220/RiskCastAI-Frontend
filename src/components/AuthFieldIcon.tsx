export type AuthFieldIconName = 'user' | 'lock' | 'email' | 'phone'

interface AuthFieldIconProps {
  name: AuthFieldIconName
}

function AuthFieldIcon({ name }: AuthFieldIconProps) {
  const icon = {
    user: (
      <>
        <circle cx="10" cy="6" r="3" />
        <path d="M4 17c0-3.1 2.7-5 6-5s6 1.9 6 5" />
      </>
    ),
    lock: (
      <>
        <rect x="4" y="8.5" width="12" height="8" rx="1.5" />
        <path d="M6.5 8.5V6a3.5 3.5 0 0 1 7 0v2.5" />
        <circle cx="10" cy="12.5" r=".8" />
        <path d="M10 13.3v1.2" />
      </>
    ),
    email: (
      <>
        <rect x="3" y="4.5" width="14" height="11" rx="1.5" />
        <path d="m4 6 6 5 6-5" />
      </>
    ),
    phone: (
      <path d="M6.2 3.5H4.8c-.7 0-1.3.6-1.3 1.3 0 6 4.9 10.9 10.9 10.9.7 0 1.3-.6 1.3-1.3V13l-3.1-1.1-1.5 1.6a9.2 9.2 0 0 1-4.5-4.5l1.6-1.5-1.1-3.1h-.9Z" />
    ),
  }[name]

  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon}
    </svg>
  )
}

export default AuthFieldIcon
