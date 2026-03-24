import Display from '@/app/components/zustand/Display'
import Actions from '@/app/components/zustand/Actions'
import Reset from '@/app/components/zustand/Reset'
import Derived from '@/app/components/zustand/Derived'
import styles from './page.module.scss'

const ZustandDashboardPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Zustand Dashboard</h1>
      <div className={styles.grid}>
        <Display />
        <Actions />
        <Derived />
        <Reset />
      </div>
    </div>
  )
}

export default ZustandDashboardPage
