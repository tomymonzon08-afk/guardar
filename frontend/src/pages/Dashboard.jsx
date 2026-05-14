import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usuariosApi } from '../api/client.js'

export default function Dashboard() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function cargar() {
      try {
        const local = JSON.parse(localStorage.getItem('usuario'))
        if (!local) {
          handleLogout()
          return
        }
        const { data } = await usuariosApi.obtenerPorId(local.id)
        setUsuario(data)
      } catch (err) {
        setError(err.message)
        if (err.message.toLowerCase().includes('token')) {
          handleLogout()
        }
      }
    }
    cargar()
  }, [])

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    navigate('/', { replace: true })
  }

  return (
    <div className="container">
      <div className="card dashboard">
        <h1>Bienvenido</h1>
        <div className="user-info">
          {error && <p style={{ color: '#721c24' }}>{error}</p>}
          {!usuario && !error && <p>Cargando...</p>}
          {usuario && (
            <>
              <p><strong>Nombre:</strong> {usuario.nombre}</p>
              <p><strong>Email:</strong> {usuario.email}</p>
              <p><strong>Rol:</strong> {usuario.rol}</p>
              <p>
                <strong>Miembro desde:</strong>{' '}
                {new Date(usuario.createdAt).toLocaleDateString()}
              </p>
            </>
          )}
        </div>
        <button className="btn-secondary" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  )
}
