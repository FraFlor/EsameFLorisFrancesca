import { useEffect, useState } from 'react'
import type { Sala, Prenotazione, NuovaPrenotazione } from './types'
import { getSale, getPrenotazioni, creaPrenotazione } from './api'
import ListaPrenotazioni from './components/ListaPrenotazioni'
import FormPrenotazione from './components/FormPrenotazione'



 

function App() {
  // in app ci sono i dati condivisi da form e lista.
  const [sale, setSale] = useState<Sala[]>([])
  const [prenotazioni, setPrenotazioni] = useState<Prenotazione[]>([])
  const [caricamento, setCaricamento] = useState(true)
  const [erroreCaricamento, setErroreCaricamento] = useState('')

  // Scarica sale e prenotazioni dal backend (le due GET in parallelo).
  async function caricaDati() {
    try {
      const [saleResp, prenotazioniResp] = await Promise.all([getSale(), getPrenotazioni()])
      setSale(saleResp)
      setPrenotazioni(prenotazioniResp)
    } catch {
      setErroreCaricamento('Impossibile contattare il server. Controlla che il backend PHP sia avviato.')
    } finally {
      setCaricamento(false)
    }
  }

  useEffect(() => {
    caricaDati()
  }, [])

  // Qui viene salvata la prenotazione e poi ricarica la lista aggiornata
  async function handleCreata(nuova: NuovaPrenotazione) {
    await creaPrenotazione(nuova)
    await caricaDati()
  }

  return (
    <div className="container">
      <h1>Prenota la tua sala riunioni con Engim</h1>
      <h3 style={{ textAlign: 'center' }}> <span style={{ color: 'red' }}>ATTENZIONE! Si prega di leggere quanto segue.
        </span> 
        </h3>
        <h4 style={{ textAlign: 'center' }}>Al fine di garantire l'efficienza del nostro servizio,
           si invita la gentile clientela a riservare le sale in base al numero dei partecipanti.
           Si prega, pertanto, di non occupare aule di capienza superiore in presenza di piccoli gruppi e, specularmente, di non eccedere i limiti di affollamento previsti per i locali minori.
           Tale condotta, oltre a preservare un principio di equità nell'accesso alle risorse, è indispensabile
           per garantire la massima sicurezza e la tutela dell'incolumità pubblica in caso di emergenza.
          </h4>

      {caricamento && <p>Caricamento in corso…</p>}
      {erroreCaricamento && <p className="messaggio errore">{erroreCaricamento}</p>}

      {!caricamento && !erroreCaricamento && (
        <>
          <FormPrenotazione sale={sale} prenotazioni={prenotazioni} onCreata={handleCreata} />
          <ListaPrenotazioni prenotazioni={prenotazioni} />
        </>
      )}
    </div>
  )


  
}



export default App
