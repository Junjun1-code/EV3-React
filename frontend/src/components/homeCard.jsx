import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function HomeCard({ item, role }) {
    if (item.allowed !== '*' && !item.allowed.includes(role)) return null

    return (
      <Card className="home-card">
        <Card.Body>
          <Card.Title>{item.section_name}</Card.Title>
          <Card.Text>
              {item.section_desc}
          </Card.Text>
          <Button as={Link} to={item.section_url} variant="primary">Acceder seccion</Button>
        </Card.Body>
      </Card>
    )
}

export default HomeCard;