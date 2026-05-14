import { usuarioRepository } from '../repositories/usuario.repository.js'

export const usuariosService = {
  async obtenerPorId(id) {
    const usuario = await usuarioRepository.findById(id)
    if (!usuario) {
      throw new Error('Usuario no encontrado')
    }
    const { password: _, ...usuarioSinPassword } = usuario
    return usuarioSinPassword
  },

  async actualizar(id, data) {
    const usuario = await usuarioRepository.findById(id)
    if (!usuario) {
      throw new Error('Usuario no encontrado')
    }
    const actualizado = await usuarioRepository.update(id, data)
    const { password: _, ...usuarioSinPassword } = actualizado
    return usuarioSinPassword
  },

  async eliminar(id) {
    const usuario = await usuarioRepository.findById(id)
    if (!usuario) {
      throw new Error('Usuario no encontrado')
    }
    return await usuarioRepository.delete(id)
  }
}
