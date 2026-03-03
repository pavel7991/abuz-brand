import React, { useState } from 'react'
import './App.css'

const BANNED_BRANDS: string[] = [
  "dice wise", "caso casino", "norppa casino", "slotmonster", "kakadu casino",
  "tomb riches", "betspino", "nifty casino", "tahiti casino", "sombrero spins",
  "taika spins", "katana spin", "scibet", "dazzle hand", "megapari",
  "galera bet", "dolly casino", "elonbet", "lotto go", "7bit",
  "betano", "casino77", "donbet", "jackpot city", "lukki",
  "nitrobet", "betway", "bodog", "unibet", "wazamba"
]

interface MatchResult {
  input: string
  matched: string
}

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('')
  const [matches, setMatches] = useState<MatchResult[]>([])
  const [showResults, setShowResults] = useState<boolean>(false)

  const normalizeBasic = (str: string): string => {
    return str.trim().toLowerCase().replace(/\s+/g, ' ').trim()
  }

  const normalizeNoSpaces = (str: string): string => {
    return str.trim().toLowerCase().replace(/[\s-]+/g, '')
  }

  const normalizeSorted = (str: string): string => {
    return str
      .trim()
      .toLowerCase()
      .replace(/[\s-]+/g, ' ')
      .split(' ')
      .sort()
      .join(' ')
  }

  const normalizeSortedNoSpaces = (str: string): string => {
    return str
      .trim()
      .toLowerCase()
      .replace(/[\s-]+/g, ' ')
      .split(' ')
      .sort()
      .join('')
  }

  const findMatches = (): void => {
    const inputBrands: string[] = inputText
      .split('\n')
      .map(b => b.trim())
      .filter(b => b.length > 0)

    const bannedVariants = BANNED_BRANDS.map(brand => ({
      original: brand,
      basic: normalizeBasic(brand),
      noSpaces: normalizeNoSpaces(brand),
      sorted: normalizeSorted(brand),
      sortedNoSpaces: normalizeSortedNoSpaces(brand)
    }))

    const foundMatches: MatchResult[] = []

    inputBrands.forEach(inputBrand => {
      const inputBasic = normalizeBasic(inputBrand)
      const inputNoSpaces = normalizeNoSpaces(inputBrand)
      const inputSorted = normalizeSorted(inputBrand)
      const inputSortedNoSpaces = normalizeSortedNoSpaces(inputBrand)

      const match = bannedVariants.find(banned =>
        inputBasic === banned.basic ||
        inputNoSpaces === banned.noSpaces ||
        inputSorted === banned.sorted ||
        inputSortedNoSpaces === banned.sortedNoSpaces ||
        (inputNoSpaces.length > 3 && banned.noSpaces.includes(inputNoSpaces)) ||
        (banned.noSpaces.length > 3 && inputNoSpaces.includes(banned.noSpaces))
      )

      if (match) {
        const exists = foundMatches.some(m =>
          m.input === inputBrand && m.matched === match.original
        )
        if (!exists) {
          foundMatches.push({ input: inputBrand, matched: match.original })
        }
      }
    })

    setMatches(foundMatches)
    setShowResults(true)
  }

  const clearAll = (): void => {
    setInputText('')
    setMatches([])
    setShowResults(false)
  }

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1 className="title">BRAND<span>MATCH</span></h1>
          <p className="subtitle">проверка запрещенных брендов</p>
        </div>

        <div className="input-section">
          <textarea
            className="textarea"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="вставьте бренды (каждый с новой строки)"
            rows={5}
          />
          <div className="actions">
            <button className="btn primary" onClick={findMatches} disabled={!inputText.trim()}>
              найти
            </button>
            <button className="btn secondary" onClick={clearAll}>
              очистить
            </button>
          </div>
        </div>

        {showResults && (
          <div className="results">
            <div className="results-header">
              <span>результаты</span>
              {matches.length > 0 && <span className="badge">{matches.length}</span>}
            </div>
            {matches.length > 0 ? (
              <div className="matches">
                {matches.map((match, i) => (
                  <div key={i} className="match-item-horizontal">
                    <span className="match-input">{match.input}</span>
                    <span className="match-arrow">→</span>
                    <span className="match-banned-chip">{match.matched}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-matches">
                <span>✓</span>
                <span>совпадений нет</span>
              </div>
            )}
          </div>
        )}

        <div className="brands-preview">
          <div className="preview-header">
            <span>запрещенные бренды</span>
            <span className="count">{BANNED_BRANDS.length}</span>
          </div>
          <div className="brands-list">
            {BANNED_BRANDS.map((brand, i) => (
              <span key={i} className="brand-chip">{brand}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App