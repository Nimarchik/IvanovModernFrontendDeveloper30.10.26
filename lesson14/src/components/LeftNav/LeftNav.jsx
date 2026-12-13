import { Link } from 'react-router';
import style from '../../styles/styles.module.css'


const LeftNav = () => {
  return (<>
    <ul className={style.listNav}>
      <li className={style.listNavItem}>
        <Link to={'/'} className={style.listNavItemLink}>Home</Link>
      </li>
      <li className={style.listNavItem}>
        <Link to={'About'} className={style.listNavItemLink}>About</Link>
      </li>
    </ul>
  </>);
};

export default LeftNav;