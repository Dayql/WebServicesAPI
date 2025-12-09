import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

const ListAlertsController = () => import('#alerts/controllers/alerts/list_alerts_controller')
const ShowAlertController = () => import('#alerts/controllers/alerts/show_alert_controller')
const CreateAlertController = () => import('#alerts/controllers/alerts/create_alert_controller')
const UpdateAlertController = () => import('#alerts/controllers/alerts/update_alert_controller')
const DeleteAlertController = () => import('#alerts/controllers/alerts/delete_alert_controller')
const ListCategoriesController = () =>
  import('#alerts/controllers/categories/list_categories_controller')
const ShowCategoryController = () =>
  import('#alerts/controllers/categories/show_category_controller')
const CreateCategoryController = () =>
  import('#alerts/controllers/categories/create_category_controller')
const UpdateCategoryController = () =>
  import('#alerts/controllers/categories/update_category_controller')
const DeleteCategoryController = () =>
  import('#alerts/controllers/categories/delete_category_controller')
const ListParticipationsController = () =>
  import('#alerts/controllers/participations/list_participations_controller')
const ShowParticipationController = () =>
  import('#alerts/controllers/participations/show_participation_controller')
const CreateParticipationController = () =>
  import('#alerts/controllers/participations/create_participation_controller')
const DeleteParticipationController = () =>
  import('#alerts/controllers/participations/delete_participation_controller')

router
  .group(() => {
    // ALERTS
    router.get('/alerts', [ListAlertsController, 'index']).as('alerts.index')
    router.get('/alerts/:id', [ShowAlertController, 'show']).as('alerts.show')
    router.post('/alerts', [CreateAlertController, 'store']).as('alerts.store')
    router.put('/alerts/:id', [UpdateAlertController, 'update']).as('alerts.update')
    router.delete('/alerts/:id', [DeleteAlertController, 'destroy']).as('alerts.destroy')

    // CATEGORIES
    router.get('/categories', [ListCategoriesController, 'index']).as('categories.index')
    router.get('/categories/:id', [ShowCategoryController, 'show']).as('categories.show')
    router.post('/categories', [CreateCategoryController, 'store']).as('categories.store')
    router.put('/categories/:id', [UpdateCategoryController, 'update']).as('categories.update')
    router.delete('/categories/:id', [DeleteCategoryController, 'destroy']).as('categories.destroy')

    // PARTICIPATIONS
    router
      .get('/participations', [ListParticipationsController, 'index'])
      .as('participations.index')
    router
      .get('/participations/:id', [ShowParticipationController, 'show'])
      .as('participations.show')
    router
      .post('/participations', [CreateParticipationController, 'store'])
      .as('participations.store')
    router
      .delete('/participations/:id', [DeleteParticipationController, 'destroy'])
      .as('participations.destroy')
  })
  .prefix('/api/alertes_citoyennes')
  .use(middleware.auth())
