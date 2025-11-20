import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

const ListAlertsController = () => import('#alerts/controllers/list_alerts_controller')
const ShowAlertController = () => import('#alerts/controllers/show_alert_controller')
const CreateAlertController = () => import('#alerts/controllers/create_alert_controller')

router
  .group(() => {
    router.get('/alerts', [ListAlertsController, 'index']).as('alerts.index').use(middleware.auth())

    router
      .get('/alerts/:id', [ShowAlertController, 'show'])
      .as('alerts.show')
      .use(middleware.auth())

    router
      .post('/alerts', [CreateAlertController, 'store'])
      .as('alerts.store')
      .use(middleware.auth())
  })
  .prefix('/api')
