import { useForm } from '@tanstack/react-form'
import { useRenderCount } from '../hooks/useRenderCount'
import {
  badge,
  btn,
  btnPrimary,
  callout,
  checkboxRow,
  field,
  fieldControl,
  fieldError,
  fieldLabel,
  fieldMeta,
  panel,
  panelHead,
  panelTitle,
  sectionEyebrow,
  sectionHead,
  sectionLede,
  sectionTitle,
} from '../lib/ui'

const ROLES = ['Inżynier', 'Projektant', 'Produkt', 'Inne'] as const

// Border classes for a form control, swapping to the error color when invalid.
const control = (invalid: boolean) =>
  `${fieldControl} ${invalid ? 'border border-bad' : 'border border-border'}`

// A tiny component that only re-renders when the character count it
// subscribes to changes — a stand-in for scoping renders with
// form.Subscribe, the form-side equivalent of the memo demo in section 1.
function BioCounter({ count, max }: { count: number; max: number }) {
  const renders = useRenderCount('BioCounter (scoped subscribe)')
  return (
    <span>
      {count}/{max} · rendery w zakresie: {renders}
    </span>
  )
}

export function TanStackFormDemo() {
  const formRenders = useRenderCount('TanStackFormDemo (whole form)')

  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      role: 'Inżynier' as (typeof ROLES)[number],
      notifyBySms: false,
      phone: '',
      bio: '',
    },
    onSubmit: async () => {
      await new Promise((resolve) => setTimeout(resolve, 600))
    },
  })

  return (
    <section>
      <div className={sectionHead}>
        <p className={`${sectionEyebrow} text-form-accent-text`}>tanstack form</p>
        <h1 className={sectionTitle}>Bezpieczne typowo formularze, obserwowane na żywo</h1>
        <p className={sectionLede}>
          Wypełnij formularz z otwartym panelem <strong>TanStack Devtools</strong>{' '}
          (w prawym dolnym rogu strony — jest zamontowany globalnie), aby
          widzieć wartości pól, stan walidacji i błędy aktualizujące się w
          trakcie pisania. Pole nazwy uruchamia symulowane asynchroniczne
          sprawdzenie „czy nazwa jest zajęta?”.
        </p>
      </div>

      <form
        className={panel}
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div className={panelHead}>
          <h2 className={panelTitle}>Utwórz projekt</h2>
          <span className={badge}>
            rendery całego formularza:{' '}
            <span className="text-form-accent-text">{formRenders}</span>
          </span>
        </div>

        <form.Field
          name="name"
          asyncDebounceMs={500}
          validators={{
            onChange: ({ value }) =>
              !value
                ? 'Nazwa projektu jest wymagana'
                : value.length < 3
                  ? 'Musi mieć co najmniej 3 znaki'
                  : undefined,
            onChangeAsync: async ({ value }) => {
              if (!value || value.length < 3) return undefined
              await new Promise((resolve) => setTimeout(resolve, 700))
              const taken = value.trim().toLowerCase() === 'taken'
              return taken
                ? 'Ta nazwa jest już zajęta (wpisz cokolwiek poza „taken”)'
                : undefined
            },
          }}
        >
          {(field_) => {
            const invalid = !field_.state.meta.isValid && field_.state.meta.isTouched
            return (
              <div className={field}>
                <label className={fieldLabel} htmlFor={field_.name}>
                  Nazwa projektu
                </label>
                <input
                  id={field_.name}
                  type="text"
                  className={control(invalid)}
                  value={field_.state.value}
                  onBlur={field_.handleBlur}
                  onChange={(e) => field_.handleChange(e.target.value)}
                  placeholder="np. Przeprojektowanie Northwind"
                />
                {field_.state.meta.isValidating && (
                  <p className={fieldMeta}>sprawdzanie dostępności…</p>
                )}
                {field_.state.meta.isTouched && !field_.state.meta.isValid && (
                  <p className={fieldError}>{field_.state.meta.errors.join(', ')}</p>
                )}
              </div>
            )
          }}
        </form.Field>

        <form.Field
          name="email"
          validators={{
            onChange: ({ value }) =>
              !value
                ? 'E-mail jest wymagany'
                : !/^\S+@\S+\.\S+$/.test(value)
                  ? 'Podaj prawidłowy adres e-mail'
                  : undefined,
          }}
        >
          {(field_) => {
            const invalid = !field_.state.meta.isValid && field_.state.meta.isTouched
            return (
              <div className={field}>
                <label className={fieldLabel} htmlFor={field_.name}>
                  E-mail kontaktowy
                </label>
                <input
                  id={field_.name}
                  type="email"
                  className={control(invalid)}
                  value={field_.state.value}
                  onBlur={field_.handleBlur}
                  onChange={(e) => field_.handleChange(e.target.value)}
                  placeholder="you@company.com"
                />
                {field_.state.meta.isTouched && !field_.state.meta.isValid && (
                  <p className={fieldError}>{field_.state.meta.errors.join(', ')}</p>
                )}
              </div>
            )
          }}
        </form.Field>

        <form.Field name="role">
          {(field_) => (
            <div className={field}>
              <label className={fieldLabel} htmlFor={field_.name}>
                Rola
              </label>
              <select
                id={field_.name}
                className={control(false)}
                value={field_.state.value}
                onChange={(e) => field_.handleChange(e.target.value as (typeof ROLES)[number])}
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          )}
        </form.Field>

        <form.Field name="notifyBySms">
          {(field_) => (
            <div className={field}>
              <label className={checkboxRow}>
                <input
                  type="checkbox"
                  checked={field_.state.value}
                  onChange={(e) => field_.handleChange(e.target.checked)}
                />
                Powiadom mnie SMS-em
              </label>
            </div>
          )}
        </form.Field>

        {/* Cross-field validation: phone becomes required only when notifyBySms is on. */}
        <form.Subscribe selector={(state) => state.values.notifyBySms}>
          {(notifyBySms) =>
            notifyBySms && (
              <form.Field
                name="phone"
                validators={{
                  onChange: ({ value }) =>
                    !value ? 'Numer telefonu jest wymagany dla powiadomień SMS' : undefined,
                }}
              >
                {(field_) => {
                  const invalid = !field_.state.meta.isValid && field_.state.meta.isTouched
                  return (
                    <div className={field}>
                      <label className={fieldLabel} htmlFor={field_.name}>
                        Numer telefonu
                      </label>
                      <input
                        id={field_.name}
                        type="tel"
                        className={control(invalid)}
                        value={field_.state.value}
                        onBlur={field_.handleBlur}
                        onChange={(e) => field_.handleChange(e.target.value)}
                        placeholder="+48 555 000 123"
                      />
                      {field_.state.meta.isTouched && !field_.state.meta.isValid && (
                        <p className={fieldError}>{field_.state.meta.errors.join(', ')}</p>
                      )}
                    </div>
                  )
                }}
              </form.Field>
            )
          }
        </form.Subscribe>

        <form.Field
          name="bio"
          validators={{
            onChange: ({ value }) =>
              value.length > 140 ? 'Zmieść się w 140 znakach' : undefined,
          }}
        >
          {(field_) => (
            <div className={field}>
              <label className={fieldLabel} htmlFor={field_.name}>
                Krótki opis
              </label>
              <textarea
                id={field_.name}
                className={`${control(!field_.state.meta.isValid)} min-h-[72px] resize-y`}
                value={field_.state.value}
                onChange={(e) => field_.handleChange(e.target.value)}
                placeholder="O czym jest ten projekt?"
              />
              <div className={fieldMeta}>
                <form.Subscribe selector={(state) => state.values.bio.length}>
                  {(len) => <BioCounter count={len} max={140} />}
                </form.Subscribe>
                {!field_.state.meta.isValid && (
                  <span className="text-bad">{field_.state.meta.errors.join(', ')}</span>
                )}
              </div>
            </div>
          )}
        </form.Field>

        <div className="mt-2 flex gap-2.5">
          <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting] as const}>
            {([canSubmit, isSubmitting]) => (
              <button
                className={`${btn} ${btnPrimary.form}`}
                type="submit"
                disabled={!canSubmit}
              >
                {isSubmitting ? 'wysyłanie…' : 'utwórz projekt'}
              </button>
            )}
          </form.Subscribe>
          <button
            className={btn}
            type="button"
            onClick={(e) => {
              e.preventDefault()
              form.reset()
            }}
          >
            resetuj
          </button>
        </div>
      </form>

      <div className={callout}>
        <strong>Na co patrzeć w prawdziwych devtools:</strong> licznik renderów
        komponentu <code>BioCounter</code> rośnie tylko wtedy, gdy piszesz w
        polu opisu — pisanie w polu „nazwa” czy „e-mail” go nie dotyka, bo
        subskrybuje jedynie <code>state.values.bio.length</code> przez{' '}
        <code>form.Subscribe</code>. Porównaj to z odznaką „rendery całego
        formularza” powyżej, która rośnie przy każdym naciśnięciu klawisza w
        dowolnym polu. Następnie otwórz panel formularza w TanStack Devtools,
        aby zobaczyć tę samą historię z poziomu inspektora stanu samej
        biblioteki — na żywo wartości pól, status walidacji i mapę błędów.
      </div>
    </section>
  )
}
