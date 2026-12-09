import logo from '../assets/money-builder-logo.jpeg'

const Header = ({title, subtitle}) => {
  return (
    <header id="header">
      <img src={logo} alt="Logo" />
      <h1>{title}</h1>
      <h3 id="subtitle"><i>{subtitle}</i></h3>
    </header>
  )
}

export default Header
