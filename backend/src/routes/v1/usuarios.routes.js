import { Router } from 'express'
import { usuariosController } from '../../controllers/usuarios.controller.js'
import { authMiddleware } from '../../middlewares/auth.js'

const router = Router()

router.get('/:id', authMiddleware.verifyToken, usuariosController.obtenerPorId)
router.put('/:id', authMiddleware.verifyToken, usuariosController.actualizar)
router.delete('/:id', authMiddleware.verifyToken, authMiddleware.authorize('ADMIN'), usuariosController.eliminar)

export default router
