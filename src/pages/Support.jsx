import React from 'react';
import './Support.css';

const Support = () => {
    return (
        <section id="support" className="support-section glass container">
            <div className="support-content">
                <h2>Precisa de ajuda?</h2>
                <p>Nossa equipe de especialistas em IA e nutrição está pronta para atender você.</p>
                <form className="support-form">
                    <input type="text" placeholder="Seu Nome" className="input glass" />
                    <input type="email" placeholder="Seu E-mail" className="input glass" />
                    <textarea placeholder="Como podemos ajudar?" className="input glass" rows="4"></textarea>
                    <button type="submit" className="btn btn-primary">Enviar Mensagem</button>
                </form>
            </div>
        </section>
    );
};

export default Support;
