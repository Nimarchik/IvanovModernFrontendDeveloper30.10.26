import LeftNav from "../LeftNav/LeftNav";
import style from '../../styles/styles.module.css'

const Header = () => {

  return (<>
    <header className={style.header}>
      <LeftNav />
    </header>
  </>);
};

export default Header;