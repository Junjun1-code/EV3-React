import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function HomeCard({ item, role }) {
    if (item.allowed !== '*' && !item.allowed.includes(role)) return null

    return (
      <Card style={{ width: '18rem' }}>
        <Card.Body>
          <Card.Title>{item.section_name}</Card.Title>
          <Card.Text>
              {item.section_desc}
          </Card.Text>
          <Button href={item.section_url} variant="primary">Acceder seccion</Button>
        </Card.Body>
      </Card>
    )
}

export default HomeCard;