import { m } from 'framer-motion';
import { CentreBlock } from '../components';
import styles from '../style';
import { pageFade } from '../utils/motion';

const Home = () => {
  return (
    <div className={styles.flexStart}>
      <div className={styles.boxWidth}>
        <m.div {...pageFade}>
          <CentreBlock />
        </m.div>
      </div>
    </div>
  );
};

export default Home;
