import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Wheel } from './components/Wheel'
import { BUSINESS, COLORS, FAQ, PRICE_OBSERVED, SETS, STYLES, type ColorName, type StyleId } from './data'

/** Renders text, marking [[PLACEHOLDER: …]] segments so they are visible and searchable. */
function T({ children }: { children: string }) {
  const parts = children.split(/(\[\[PLACEHOLDER:[^\]]*\]\])/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('[[PLACEHOLDER') ? (
          <span key={i} className="placeholder" data-placeholder>
            {p}
          </span>
        ) : (
          p
        ),
      )}
    </>
  )
}

const hexOf = (name: ColorName) => COLORS.find((c) => c.name === name)!.hex

function ConceptBanner() {
  return (
    <div className="bg-rubber text-wall text-xs on-dark">
      <p className="container-k py-2">
        Unofficial design concept for {BUSINESS.legalName}, made without the business's involvement. It is not the
        business's website, and forms on this page send nothing.
      </p>
    </div>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-chrome/50 bg-wall/95 backdrop-blur">
      <div className="container-k flex h-[72px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 no-underline" aria-label="Kustom Tires, back to top">
          <span className="display text-[30px] leading-none font-[900]">Kustom Tires</span>
          <span aria-hidden className="stripe-fill inline-block h-[26px] w-[9px] rounded-[2px]" style={{ background: 'var(--stripe)' }} />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-2 text-sm font-medium lg:flex [&>a]:px-2 [&>a]:py-3">
          <a href="#sets" className="hover:underline">Sets and prices</a>
          <a href="#made" className="hover:underline">How it's made</a>
          <a href="#faq" className="hover:underline">Questions</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <a className="btn btn-line hidden md:inline-flex" href={BUSINESS.phoneHref}>
            Call {BUSINESS.phoneDisplay}
          </a>
          <a className="btn btn-dark" href="#request">
            Request a set
          </a>
        </div>
      </div>
    </header>
  )
}

type PickerProps = {
  style: StyleId
  color: ColorName
  setStyle: (s: StyleId) => void
  setColor: (c: ColorName) => void
}

function Picker({ style, color, setStyle, setColor }: PickerProps) {
  const usesColor = STYLES.find((s) => s.id === style)!.usesColor
  return (
    <div>
      <fieldset className="mb-6">
        <legend className="mb-3 font-semibold">Stripe style</legend>
        <div className="flex flex-wrap gap-2">
          {STYLES.map((s) => (
            <label
              key={s.id}
              className="relative cursor-pointer rounded-full border-2 border-rubber px-4 py-[10px] text-sm font-medium has-[:checked]:bg-rubber has-[:checked]:text-wall has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-rubber"
            >
              <input
                type="radio"
                name="style"
                value={s.id}
                checked={style === s.id}
                onChange={() => setStyle(s.id)}
                className="picker-control absolute opacity-0"
              />
              {s.label}
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm text-steel">{STYLES.find((s) => s.id === style)!.spec}</p>
      </fieldset>
      <fieldset disabled={!usesColor} className="disabled:opacity-45">
        <legend className="mb-3 font-semibold">
          Color: <span className="font-medium">{usesColor ? color : 'not used with this style'}</span>
        </legend>
        <div className="grid grid-cols-5 gap-x-3 gap-y-3 sm:w-max sm:gap-x-4">
          {COLORS.map((c) => (
            <label key={c.name} className="group flex cursor-pointer flex-col items-center gap-1 text-xs has-[:checked]:font-semibold">
              <input
                type="radio"
                name="color"
                value={c.name}
                checked={color === c.name}
                onChange={() => setColor(c.name)}
                className="picker-control peer absolute opacity-0"
              />
              <span
                aria-hidden
                className="block h-11 w-11 rounded-full border-[3px] border-rubber shadow-[inset_0_0_0_4px_var(--color-wall)] peer-checked:shadow-[inset_0_0_0_4px_var(--color-wall),0_0_0_3px_var(--color-wall),0_0_0_5px_var(--color-rubber)] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-5 peer-focus-visible:outline-rubber"
                style={{ background: c.hex }}
              />
              {c.name}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  )
}

function Hero(props: PickerProps & { onRequest: () => void }) {
  const { style, color } = props
  return (
    <section id="top" aria-labelledby="hero-title" className="pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="container-k grid items-center gap-x-12 gap-y-8 lg:grid-cols-[1.05fr_1fr]">
        <div className="lg:row-span-2">
          <h1 id="hero-title" className="display text-[clamp(56px,14vw,104px)]">
            Your color.
            <br />
            Your stripe.
            <br />
            Rolling on 13s.
          </h1>
          <p className="mt-5 max-w-[36ch] text-[19px] text-steel md:text-[20px]">
            Custom whitewalls and colored stripes for 13" and 14" lowrider tires, from Kustom Tires in Scottsdale, Arizona.{' '}
            <strong className="font-semibold text-rubber">Sets from $550.</strong>
          </p>
          <p className="mt-2 text-xs text-steel">
            Set prices as published on kustomtires.com, observed {PRICE_OBSERVED}, to be confirmed.
          </p>
          {/* The sticky wheel's container ends with the picker, so it can never cover the CTAs below (audit K-23) */}
          <div>
          <div className="sticky top-[72px] z-10 -mx-5 mt-6 bg-wall px-5 py-2 lg:hidden">
            <figure className="mx-auto max-w-[220px] sm:max-w-[280px]">
              <Wheel style={style} color={hexOf(color)} colorName={color} />
              <figcaption className="mt-1 text-center text-xs text-steel">Illustration. Preview colors are approximate.</figcaption>
            </figure>
          </div>
          <div className="mt-6 lg:mt-8">
            <Picker {...props} />
          </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-dark" href="#sets">Shop sets</a>
            <button type="button" className="btn btn-line" onClick={props.onRequest}>Request this combo</button>
          </div>
        </div>
        <figure className="hidden w-full max-w-[540px] justify-self-center lg:block">
          <Wheel style={style} color={hexOf(color)} colorName={color} />
          <figcaption className="mt-3 text-center text-xs text-steel">Illustration. Preview colors are approximate.</figcaption>
        </figure>
      </div>
    </section>
  )
}

function Sets() {
  return (
    <section id="sets" aria-labelledby="sets-title" className="on-dark bg-rubber py-16 text-wall md:py-24">
      <div className="container-k">
        <h2 id="sets-title" className="display text-[clamp(44px,6vw,68px)]">Sets and prices</h2>
        <p className="mt-4 max-w-[60ch] text-mist">
          Ready-made sets order straight from the Kustom Tires online store. Pick your color on the set's page.
        </p>
        <table className="mt-10 w-full border-collapse text-left">
          <caption className="sr-only">Tire sets with size, tire, style and set price</caption>
          <thead className="hidden md:table-header-group">
            <tr className="border-b border-line text-sm text-mist">
              <th scope="col" className="pr-4 pb-3 font-medium">Size</th>
              <th scope="col" className="pr-4 pb-3 font-medium">Tire</th>
              <th scope="col" className="pr-4 pb-3 font-medium">Style</th>
              <th scope="col" className="pr-4 pb-3 font-medium">Set price</th>
              <th scope="col" className="pb-3"><span className="sr-only">Link</span></th>
            </tr>
          </thead>
          <tbody>
            {SETS.map((s) => (
              <tr key={s.url} className="grid grid-cols-[1fr_auto] gap-x-4 border-b border-line py-5 md:table-row md:py-0">
                <td className="font-display text-[28px] font-[800] leading-none md:py-6 md:pr-4 md:text-[30px]">{s.size}</td>
                <td className="col-start-1 row-start-2 mt-2 text-mist md:mt-0 md:py-6 md:pr-4 md:text-wall">{s.tire}</td>
                <td className="col-span-2 mt-1 md:py-6 md:pr-4">
                  {s.style}
                  {s.note && <span className="mt-1 block text-sm text-mist">{s.note}</span>}
                </td>
                <td className="col-start-2 row-start-1 font-display text-[32px] font-[900] leading-none md:py-6 md:pr-4 md:text-[34px]">
                  ${s.price}
                </td>
                <td className="col-span-2 mt-3 md:mt-0 md:py-6 md:text-right">
                  <a className="inline-flex min-h-11 items-center whitespace-nowrap underline underline-offset-4 hover:text-white" href={s.url} target="_blank" rel="noopener">
                    View this set<span className="sr-only">: {s.size} {s.tire}, {s.style} (opens the Kustom Tires store in a new tab)</span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 text-sm text-mist">
          Prices as published on kustomtires.com, observed {PRICE_OBSERVED}, to be confirmed by Kustom Tires.{' '}
          <T>[[PLACEHOLDER: how many tires are in a set; shipping and tax]]</T>
        </p>
        <a className="btn btn-light mt-8" href={BUSINESS.shopUrl} target="_blank" rel="noopener">
          Open the online store
        </a>
      </div>
    </section>
  )
}

function SidewallStrip({ style, color }: { style: StyleId; color: string }) {
  // Flat cross-section of the sidewall: rim edge on the left, tread on the right. Widths to scale in sixteenths.
  const parts =
    style === 'stripe'
      ? [{ w: 10, c: '#F6F6F3', l: '5/8" white' }, { w: 4, c: color, l: '1/4" stripe' }]
      : style === 'solid'
        ? [{ w: 10, c: '#F6F6F3', l: 'whitewall' }, { w: 8, c: color, l: 'color band' }]
        : [{ w: 18, c: '#F6F6F3', l: '1-1/8" white' }]
  return (
    <div aria-hidden className="flex h-20 overflow-hidden rounded-[2px] bg-rubber py-3">
      <div className="w-[10%] bg-[linear-gradient(90deg,#e6e8eb,#8a8f98)]" />
      <div className="w-[6%]" />
      {parts.map((p, i) => (
        <div key={i} className="stripe-fill shadow-[inset_1px_0_0_rgba(23,23,26,.35)]" style={{ width: `${p.w * 2.6}%`, background: p.c }} />
      ))}
    </div>
  )
}

function Made({ color }: { color: ColorName }) {
  return (
    <section id="made" aria-labelledby="made-title" className="py-16 md:py-24">
      <div className="container-k">
        <h2 id="made-title" className="display text-[clamp(44px,6vw,68px)]">How it's made</h2>
        <p className="mt-4 max-w-[62ch] text-[19px] text-steel">
          The colored stripes are a clean-cut, high-quality liquid rubber coating on the tire's sidewall. There are three
          styles to pick from on the wheel; the 175/70R14 set also comes as a two-color combo.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {STYLES.map((s) => (
            <div key={s.id}>
              <SidewallStrip style={s.id} color={hexOf(color)} />
              <h3 className="mt-4 text-md font-semibold">{s.label}</h3>
              <p className="mt-1 text-steel">{s.spec}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-steel">
          Each strip shows the sidewall laid flat, rim edge on the left, in your selected color. Stripe and whitewall widths
          are as published; the solid band is drawn approximately.{' '}
          <T>[[PLACEHOLDER: short description of how the stripes are applied, and turnaround time]]</T>
        </p>
      </div>
    </section>
  )
}

function Photos() {
  const slots = ['A finished set on chrome wire wheels', 'A stripe being finished in the shop', 'A customer car rolling on Kustom whitewalls']
  return (
    <section aria-labelledby="photos-title" className="border-t border-chrome/50 py-16 md:py-24">
      <div className="container-k">
        <h2 id="photos-title" className="display text-[clamp(40px,5vw,56px)]">From the shop</h2>
        <p className="mt-4 max-w-[60ch] text-steel">
          Kustom Tires already has strong photos of its work. They will appear here once the business gives permission.
        </p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-3 sm:gap-5">
          {slots.map((s) => (
            <li key={s} className="flex items-center gap-4 rounded-[2px] border-2 border-dashed border-chrome p-4 sm:aspect-[4/5] sm:flex-col sm:justify-center sm:p-6 sm:text-center">
              <span aria-hidden className="block h-14 w-14 shrink-0 rounded-full sm:h-24 sm:w-24 border-[9px] border-rubber shadow-[inset_0_0_0_6px_var(--color-wall),inset_0_0_0_9px_var(--stripe)] sm:border-[14px] sm:shadow-[inset_0_0_0_10px_var(--color-wall),inset_0_0_0_14px_var(--stripe)]" />
              <span className="text-sm text-steel">
                <T>{`[[PLACEHOLDER: photo — ${s.toLowerCase()}]]`}</T>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

type Errors = Partial<Record<'name' | 'contact' | 'email' | 'size', string>>

type ComboProps = { pick: string; combo: string; edited: boolean; onEdit: (v: string) => void; onUsePick: () => void }

function RequestForm({ pick, combo, edited, onEdit, onUsePick }: ComboProps) {
  const id = useId()
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const statusRef = useRef<HTMLDivElement>(null)
  const comboInputRef = useRef<HTMLInputElement>(null)


  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const next: Errors = {}
    if (!String(f.get('name')).trim()) next.name = 'Enter your name.'
    const email = String(f.get('email')).trim()
    if (!String(f.get('phone')).trim() && !email) next.contact = 'Enter a phone number or an e-mail address so Kustom Tires can reply.'
    else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Check the e-mail address. It should look like name@example.com.'
    if (!f.get('size')) next.size = 'Choose a tire size, or pick "Other size" and add it in the notes.'
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(true)
      requestAnimationFrame(() => statusRef.current?.focus())
    } else {
      const form = e.currentTarget
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
    }
  }

  const field = 'mt-2 block w-full min-h-12 rounded-[2px] border-2 border-wall bg-transparent px-3 py-2 text-wall placeholder:text-wall/60 aria-[invalid=true]:border-[#ffb3b3]'
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-2 text-sm font-semibold text-[#ffd0d0]">
        {errors[k]}
      </p>
    ) : null

  if (sent) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[2px] border-2 border-wall p-6 md:p-8">
        <p className="display text-[40px]">Request ready</p>
        <p className="mt-3 max-w-[48ch]">
          This is a demonstration, so nothing was sent. On a live site, this request would go straight to Kustom Tires.
        </p>
        <button type="button" className="btn btn-light mt-6" onClick={() => setSent(false)}>
          Edit the request
        </button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={submit} aria-describedby={`${id}-demo`}>
      <p id={`${id}-demo`} className="mb-2 text-sm text-wall/85">Demonstration form: nothing is sent.</p>
      <label className="mt-4 block font-semibold" htmlFor={`${id}-name`}>Name</label>
      <input id={`${id}-name`} name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-err` : undefined} />
      {err('name')}
      <div className="grid gap-x-4 sm:grid-cols-2">
        <div>
          <label className="mt-4 block font-semibold" htmlFor={`${id}-phone`}>Phone</label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.contact} aria-describedby={errors.contact ? `${id}-contact-err` : undefined} />
        </div>
        <div>
          <label className="mt-4 block font-semibold" htmlFor={`${id}-email`}>E-mail</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.contact || !!errors.email} aria-describedby={errors.contact ? `${id}-contact-err` : errors.email ? `${id}-email-err` : undefined} />
        </div>
      </div>
      {err('contact')}
      {err('email')}
      <label className="mt-4 block font-semibold" htmlFor={`${id}-size`}>Tire size</label>
      <select id={`${id}-size`} name="size" defaultValue="" className={`${field} [&>option]:text-rubber`} aria-invalid={!!errors.size} aria-describedby={errors.size ? `${id}-size-err` : undefined}>
        <option value="" disabled>Choose a size</option>
        <option>155/80R13</option>
        <option>175/70R14</option>
        <option>Other size</option>
      </select>
      {err('size')}
      <label className="mt-4 block font-semibold" htmlFor={`${id}-combo`}>Style and color</label>
      <input id={`${id}-combo`} ref={comboInputRef} name="combo" value={combo} onChange={(e) => onEdit(e.target.value)} className={field} aria-describedby={`${id}-combo-hint`} />
      <div id={`${id}-combo-hint`} className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-wall/85">
        {edited && combo !== pick ? (
          <>
            <span>Your wheel pick is now: {pick}.</span>
            <button type="button" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4" onClick={() => { onUsePick(); requestAnimationFrame(() => comboInputRef.current?.focus()) }}>
              Use my current pick
            </button>
          </>
        ) : (
          <span>Follows your picks on the wheel above. You can type your own.</span>
        )}
      </div>
      <label className="mt-4 block font-semibold" htmlFor={`${id}-notes`}>Notes</label>
      <textarea id={`${id}-notes`} name="notes" rows={3} className={field} placeholder="Two colors, other sizes, questions" />
      <button type="submit" className="btn btn-light mt-6 w-full sm:w-auto">Send request</button>
    </form>
  )
}

function Request(props: ComboProps) {
  return (
    <section id="request" aria-labelledby="request-title" className="on-dark bg-oxblood py-16 text-wall md:py-24">
      <div className="container-k grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 id="request-title" className="display text-[clamp(44px,6vw,68px)]">Want a combo that isn't listed?</h2>
          <p className="mt-5 max-w-[42ch] text-[19px] text-wall/90">
            Tell Kustom Tires your size, style and colors. Your picks from the wheel above are filled in for you.
          </p>
          <p className="mt-4 text-wall/90">
            <T>[[PLACEHOLDER: how requests are answered and the usual turnaround]]</T>
          </p>
          <p className="mt-6">
            Prefer to talk?{' '}
            <a className="font-semibold underline underline-offset-4" href={BUSINESS.phoneHref}>
              Call {BUSINESS.phoneDisplay}
            </a>
          </p>
        </div>
        <RequestForm {...props} />
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-16 md:py-24">
      <div className="container-k grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <h2 id="faq-title" className="display text-[clamp(44px,6vw,68px)]">Questions</h2>
        <div className="border-t border-rubber">
          {FAQ.map((f) => (
            <details key={f.q} className="border-b border-rubber">
              <summary className="flex min-h-14 items-center justify-between gap-6 py-4 text-md font-semibold">
                {f.q}
                <span aria-hidden className="faq-sign font-display text-[34px] leading-none">+</span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-steel">
                <T>{f.a}</T>
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const row = (label: string, value: ReactNode) => (
    <div className="grid gap-1 border-b border-line py-5 sm:grid-cols-[180px_1fr]">
      <dt className="text-mist">{label}</dt>
      <dd>{value}</dd>
    </div>
  )
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-dark bg-rubber py-16 text-wall md:py-24">
      <div className="container-k grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 id="contact-title" className="display text-[clamp(44px,6vw,68px)]">Find Kustom Tires</h2>
          <p className="mt-4 max-w-[36ch] text-mist">Based in {BUSINESS.city}. Low and slow, all over the Valley.</p>
          <a className="btn btn-light mt-8" href={BUSINESS.phoneHref}>Call {BUSINESS.phoneDisplay}</a>
        </div>
        <dl className="border-t border-line">
          {row('Phone', <a className="underline underline-offset-4" href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>)}
          {row('E-mail', <T>[[PLACEHOLDER: customer e-mail address]]</T>)}
          {row('Location', <>{BUSINESS.city}. <T>[[PLACEHOLDER: pickup or drop-off address, if customers visit]]</T></>)}
          {row('Hours', <T>[[PLACEHOLDER: opening hours]]</T>)}
          {row('Areas served', BUSINESS.serviceArea.join(', '))}
          {row('Online', <>
            <a className="underline underline-offset-4" href={BUSINESS.shopUrl} target="_blank" rel="noopener">kustomtires.com store</a>
            {' and '}
            <a className="underline underline-offset-4" href={BUSINESS.facebookUrl} target="_blank" rel="noopener">Facebook</a>{' '}
            <T>[[PLACEHOLDER: confirm the official Facebook page]]</T>
          </>)}
        </dl>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line bg-rubber pt-8 pb-28 text-sm text-mist on-dark md:pb-10">
      <div className="container-k flex flex-col gap-3 md:flex-row md:justify-between">
        <p>{BUSINESS.legalName}, {BUSINESS.city}.</p>
        <p>Unofficial concept: not affiliated with or approved by {BUSINESS.legalName}. Wheel artwork is an illustration.</p>
      </div>
    </footer>
  )
}

function MobileBar() {
  return (
    <div className="on-dark fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t-4 bg-rubber p-3 md:hidden" style={{ borderColor: 'var(--stripe)', paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
      <a className="btn btn-light" href={BUSINESS.phoneHref}>Call</a>
      <a className="btn border-wall text-wall" href="#request">Request a set</a>
    </div>
  )
}

export default function App() {
  const [style, setStyle] = useState<StyleId>('stripe')
  const [color, setColor] = useState<ColorName>('Red')
  const [comboText, setComboText] = useState('')
  const [comboEdited, setComboEdited] = useState(false)

  useEffect(() => {
    document.documentElement.style.setProperty('--stripe', style === 'enlarged' ? '#B9BDC4' : hexOf(color))
  }, [style, color])

  const styleLabel = STYLES.find((s) => s.id === style)!.label
  const pick = style === 'enlarged' ? `${styleLabel}` : `${styleLabel}, ${color}`
  // The combo field follows the picker until the visitor types in it (audit K-17, K-18)
  const combo = comboEdited ? comboText : pick

  function onRequest() {
    setComboEdited(false)
    document.getElementById('request')?.scrollIntoView()
    requestAnimationFrame(() => document.querySelector<HTMLInputElement>('#request input[name="name"]')?.focus({ preventScroll: true }))
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-wall focus:p-3">
        Skip to content
      </a>
      <ConceptBanner />
      <Header />
      <main id="main">
        <Hero style={style} color={color} setStyle={setStyle} setColor={setColor} onRequest={onRequest} />
        <Sets />
        <Made color={color} />
        <Photos />
        <Request
          pick={pick}
          combo={combo}
          edited={comboEdited}
          onEdit={(v) => { setComboText(v); setComboEdited(true) }}
          onUsePick={() => setComboEdited(false)}
        />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
