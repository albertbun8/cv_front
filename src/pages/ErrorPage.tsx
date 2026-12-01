import { Link } from 'react-router'
import './ErrorPage.css'

function ErrorPage(){
    return(
        <section className='error-page'>
            <div className='container'>
                <p className='error-code'>404</p>
                <h1 className='error-title'>Ouuhh trying to be tricky!</h1>
                <p className='error-text'>This page does not exist.</p>
                <div className='error-actions'>
                    <Link className='btn btn-primary' to={'/'}>Back to home page</Link>
                    <Link className='btn' to={'/projects'}>See my projects</Link>
                </div>
            </div>
        </section>
    )

}

export default ErrorPage