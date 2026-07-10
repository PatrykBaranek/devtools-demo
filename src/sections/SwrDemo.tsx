import { useState } from 'react'
import useSWR, { useSWRConfig } from 'swr'
import { API_BASE, fetcher, type SwrPost, type SwrUser } from '../lib/api'
import {
  badge,
  btn,
  btnPrimary,
  callout,
  panel,
  panelHead,
  panelTitle,
  renderNode,
  renderNodeLabel,
  sectionEyebrow,
  sectionHead,
  sectionLede,
  sectionTitle,
  skeleton,
  starBtn,
  switchRoot,
  switchThumb,
  switchTrack,
  userRow,
  userRowEmail,
  userRowName,
} from '../lib/ui'

export function SwrDemo() {
  const [breakUrl, setBreakUrl] = useState(false)
  const [selectedUser, setSelectedUser] = useState<number | null>(null)
  const [liveMode, setLiveMode] = useState(false)
  const [favorites, setFavorites] = useState<Record<number, boolean>>({})
  const { mutate: globalMutate } = useSWRConfig()

  const usersKey = breakUrl ? `${API_BASE}/users-does-not-exist` : `${API_BASE}/users`

  const {
    data: users,
    error: usersError,
    isLoading: usersLoading,
    mutate: mutateUsers,
  } = useSWR<SwrUser[]>(usersKey, fetcher, {
    refreshInterval: liveMode ? 4000 : 0,
  })

  // Conditional key: only fetches once a user is selected. Passing `null`
  // as the key tells SWR "don't fetch yet".
  const postsKey = selectedUser ? `${API_BASE}/posts?userId=${selectedUser}` : null
  const { data: posts, isLoading: postsLoading } = useSWR<SwrPost[]>(postsKey, fetcher)

  const toggleFavorite = async (user: SwrUser) => {
    const next = !favorites[user.id]
    setFavorites((f) => ({ ...f, [user.id]: next }))
    try {
      // Simulated write — mutate the local cache optimistically, then
      // "confirm" it. On a real API you'd pass a promise here and SWR
      // would roll back automatically on failure.
      await new Promise((resolve) => setTimeout(resolve, 350))
      globalMutate(usersKey)
    } catch {
      setFavorites((f) => ({ ...f, [user.id]: !next }))
    }
  }

  return (
    <section>
      <div className={sectionHead}>
        <p className={`${sectionEyebrow} text-swr-accent-text`}>swr</p>
        <h1 className={sectionTitle}>Stale-while-revalidate w praktyce</h1>
        <p className={sectionLede}>
          Dane ładują się z <code>jsonplaceholder.typicode.com</code>. Zainstaluj
          rozszerzenie przeglądarki <strong>SWR DevTools</strong> i otwórz jego
          panel — każda akcja poniżej (pobranie, ponowna walidacja, mutacja)
          pojawia się w jego zakładkach <strong>Cache</strong>,{' '}
          <strong>History</strong> i <strong>Network</strong> w czasie
          rzeczywistym.
        </p>
      </div>

      <div className={panel}>
        <div className={panelHead}>
          <h2 className={panelTitle}>Sterowanie</h2>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <button
            className={`${btn} ${btnPrimary.swr}`}
            type="button"
            onClick={() => mutateUsers()}
          >
            odśwież użytkowników
          </button>

          <label className={switchRoot} data-on={liveMode}>
            <span className={switchTrack}>
              <span className={switchThumb} />
            </span>
            <input
              type="checkbox"
              checked={liveMode}
              onChange={(e) => setLiveMode(e.target.checked)}
              className="hidden"
            />
            tryb na żywo (odświeżanie co 4 s)
          </label>

          <label className={switchRoot} data-on={breakUrl}>
            <span className={switchTrack}>
              <span className={switchThumb} />
            </span>
            <input
              type="checkbox"
              checked={breakUrl}
              onChange={(e) => setBreakUrl(e.target.checked)}
              className="hidden"
            />
            symuluj stan błędu
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className={panel}>
          <div className={panelHead}>
            <h2 className={panelTitle}>Użytkownicy (kliknij, aby wczytać ich posty)</h2>
            {usersLoading && <span className={badge}>ładowanie…</span>}
          </div>

          {usersLoading &&
            Array.from({ length: 4 }).map((_, i) => <div className={skeleton} key={i} />)}

          {usersError && (
            <p className="text-[13.5px] text-bad">
              Nie udało się wczytać użytkowników. Wyłącz „symuluj stan błędu” i
              kliknij odśwież.
            </p>
          )}

          {users?.map((user) => (
            <div
              className={`${userRow} ${selectedUser === user.id ? 'border-swr-accent' : 'border-border-soft'}`}
              key={user.id}
              onClick={() => setSelectedUser(user.id)}
            >
              <div>
                <div className={userRowName}>{user.name}</div>
                <div className={userRowEmail}>{user.email}</div>
              </div>
              <button
                className={starBtn}
                data-active={!!favorites[user.id]}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleFavorite(user)
                }}
                aria-label="toggle favorite"
              >
                ★
              </button>
            </div>
          ))}
        </div>

        <div className={panel}>
          <div className={panelHead}>
            <h2 className={panelTitle}>Posty</h2>
            {postsLoading && <span className={badge}>ładowanie…</span>}
          </div>
          {!selectedUser && (
            <p className="text-[13.5px] text-text-faint">
              Wybierz użytkownika po lewej. Do tego czasu klucz to{' '}
              <code>null</code>, więc SWR całkowicie pomija pobieranie — częsty
              wzorzec dla zapytań zależnych.
            </p>
          )}
          {posts?.slice(0, 5).map((post) => (
            <div className={`${renderNode} mb-2`} key={post.id}>
              <div className={renderNodeLabel}>
                <span>#{post.id}</span>
              </div>
              <p className="m-0 text-[13px] text-text-muted">{post.title}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={callout}>
        <strong>Na co patrzeć w prawdziwych devtools:</strong> otwórz zakładkę{' '}
        <strong>Cache</strong> panelu SWR DevTools i obserwuj, jak nowy wpis dla{' '}
        <code>/posts?userId=…</code> pojawia się w chwili wyboru użytkownika —
        potem wybierz innego użytkownika i wróć, aby pokazać, że dane wczytują
        się natychmiast z pamięci podręcznej, zanim zostaną ponownie
        zwalidowane w tle. Wodospad w zakładce <strong>Network</strong> to
        najczytelniejszy sposób pokazania odpytywania „trybu na żywo” co 4
        sekundy.
      </div>
    </section>
  )
}
