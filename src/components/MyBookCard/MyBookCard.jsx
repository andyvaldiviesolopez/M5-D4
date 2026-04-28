import React from 'react'
import Card from 'react-bootstrap/Card';

const MyBookCard = ({ img, title, category, price }) => {
    return (
        <div>
            <Card style={{ width: '18rem' }}>
                <Card.Img src={img} />
                <Card.Body>
                    <Card.Title>{title}</Card.Title>
                    <Card.Text>
                        {category}
                    </Card.Text>
                    <Card.Text>
                        {price}
                    </Card.Text>
                </Card.Body>
            </Card>
        </div>
    )
}

export default MyBookCard
