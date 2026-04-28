import React from 'react'
import Welcome from '../Welcome/Welcome.jsx';
import AllTheBooks from '../AllTheBooks/AllTheBooks.jsx';
import MyBookCard from '../MyBookCard/MyBookCard.jsx';

const MyMain = () => {
    return (
        <div className='container'>
            <div className="row">
                <div className="col">
                    <Welcome />
                    <AllTheBooks />
                </div>
            </div>
        </div>
    )
}

export default MyMain
