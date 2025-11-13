import Description from './Component/Description.jsx'
import Image from './Component/Image.jsx'
import Name from './Component/Name.jsx'
import Price from './Component/Price.jsx'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './style.css';

function App() {
  

  return (
    <>
    <div className='that'>
     <Card className='be'>
      {/* <Card.Img variant="top" src="holder.js/100px180" /> */}
      <Image />
<Card.Body>
        <Card.Title><Name /></Card.Title>
        <Card.Text>
        <Description />
        </Card.Text>
        <Button variant="primary"><Price /></Button>
      </Card.Body>
    </Card>
    </div>  
    </>
  )
}

export default App
