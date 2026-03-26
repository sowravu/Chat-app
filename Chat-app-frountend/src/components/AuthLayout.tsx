import type { ReactNode } from "react"
import { Link } from "react-router-dom"

type AuthLayoutProps = {
  sideLabel: string
  sideTitle: string
  sideDescription: string
  sideHighlights: string[]
  title: string
  description: string
  footerText: string
  footerLinkLabel: string
  footerLinkTo: string
  children: ReactNode
}

const AuthLayout = ({
  sideLabel,
  sideTitle,
  sideDescription,
  sideHighlights,
  title,
  description,
  footerText,
  footerLinkLabel,
  footerLinkTo,
  children,
}: AuthLayoutProps) => {
  return (
    <div className="auth-page">
      <div className="auth-background" aria-hidden="true">
        <span className="auth-orb auth-orb--one" />
        <span className="auth-orb auth-orb--two" />
      </div>

      <main className="auth-card">
        <section className="auth-aside">
          <p className="auth-eyebrow">{sideLabel}</p>
          <h1 className="auth-side-title">{sideTitle}</h1>
          <p className="auth-side-description">{sideDescription}</p>
          <ul className="auth-feature-list">
            {sideHighlights.map((highlight) => (
              <li key={highlight} className="auth-feature-item">
                {highlight}
              </li>
            ))}
          </ul>
        </section>

        <section className="auth-content">
          <h2 className="auth-title">{title}</h2>
          <p className="auth-description">{description}</p>
          {children}
          <p className="auth-footer">
            {footerText}{" "}
            <Link className="auth-link auth-link--inline" to={footerLinkTo}>
              {footerLinkLabel}
            </Link>
          </p>
        </section>
      </main>
    </div>
  )
}

export default AuthLayout
