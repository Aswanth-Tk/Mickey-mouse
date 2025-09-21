import React from 'react'
import mickeyLogo from '../../assets/Images/mickeyLogo.png'

// import '../../declaration'
// import declaration from '../../declaration'
interface mickeyLogo {
    mickeyLogo :string;
}
const MickeyLogo = () => {
  return (
    <div>
        <img src={mickeyLogo} className='logo' alt="mickeyImage" height={'200px'} width={'150px'}/>
    </div>
  )
}

export default MickeyLogo