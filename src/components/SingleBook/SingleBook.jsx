import { useState } from 'react';
import RomanceBooks from "../../Books/romance.json"
import { Card, Col, Row } from 'react-bootstrap/Card';


const SingleBook = ({book}) => {

    return (
        <div>
            <Card>
                <Card.Img variant="top" src={book.img} />
                <Card.Body>
                    <Card.Title>{book.title}</Card.Title>
                </Card.Body>
            </Card>
        </div>
    )
}

export default SingleBook
