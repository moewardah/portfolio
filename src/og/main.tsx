// The link-preview card (public/og.png), drawn with the site's own backdrop,
// type and ornaments so a shared link looks like the site. See og/index.html.
import { createRoot } from 'react-dom/client'
import Backdrop from '../components/backdrop/Backdrop'
import { Rule } from '../components/ui/Ornaments'
import { PROFILE } from '../content'
import '../index.css'
import './og.css'

createRoot(document.getElementById('root')!).render(
  <>
    <Backdrop />
    <main className="og">
      <p className="og__name">{PROFILE.name}</p>
      <h1 className="og__role">{PROFILE.role}</h1>
      <Rule className="og__rule" />
      <p className="og__pitch">{PROFILE.pitch[0]}</p>
    </main>
  </>,
)
