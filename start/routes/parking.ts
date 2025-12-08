import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

const CreatePositionController = () => import('#parking/controllers/create_position_controller')
const DeletePositionController = () => import('#parking/controllers/delete_position_controller')
const ShowPositionController = () => import('#parking/controllers/show_position_controller')
const ShowPositionHistoryController = () =>
  import('#parking/controllers/show_position_history_controller')
const UpdatePositionController = () => import('#parking/controllers/update_position_controller')

router
  .group(() => {
    router.post('/', [CreatePositionController, 'store']).as('parking.store')
    router.delete('/:id', [DeletePositionController, 'destroy']).as('parking.destroy')
    router.get('/current', [ShowPositionController, 'show']).as('current.show')
    router.get('/history', [ShowPositionHistoryController, 'show']).as('history.show')
    router.patch('/:id', [UpdatePositionController, 'update']).as('parking.update')
  })
  .prefix('/api/parking')
  .use(middleware.auth())
