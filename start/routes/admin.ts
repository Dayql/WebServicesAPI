import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

const DeleteUserController = () => import('#admin/users/controllers/delete_user_controller')
const UpdateUserController = () => import('#admin/users/controllers/update_user_controller')
const ListUsersController = () => import('#admin/users/controllers/list_users_controller')



// **Routes Admin**
router
  .group(() => {
    // **Users**
    router.get('/users', [ListUsersController, 'index']).as('admin.users.index')
    router.put('/users/:id', [UpdateUserController, 'update']).as('admin.users.update')
    router.delete('/users/:id', [DeleteUserController, 'destroy']).as('admin.users.destroy')
  })
  .prefix('/admin')
  .use([middleware.auth(), middleware.admin()])
