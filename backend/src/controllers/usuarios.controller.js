import { usuariosService } from '../services/usuarios.service.js'

export const usuariosController = {
  async obtenerPorId(req, res, next) {
    try {
      const id = parseInt(req.params.id)
      const usuario = await usuariosService.obtenerPorId(id)

      res.json({
        success: true,
        data: usuario
      })
    } catch (error) {
      next(error)
    }
  },

  async actualizar(req, res, next) {
    try {
      const id = parseInt(req.params.id)
      const usuario = await usuariosService.actualizar(id, req.body)

      res.json({
        success: true,
        data: usuario,
        message: 'Usuario actualizado'
      })
    } catch (error) {
      next(error)
    }
  },

  async eliminar(req, res, next) {
    try {
      const id = parseInt(req.params.id)
      await usuariosService.eliminar(id)

      res.json({
        success: true,
        message: 'Usuario eliminado'
      })
    } catch (error) {
      next(error)
    }
  }
}
