import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom'
import './pack.css';
import supporters from '../../images/supporters.jpg';
import stadeImage from '../../images/stade.avif';
import hotelImage from '../../images/hotel.jpg';
import cityImage from '../../images/city.jpg';
import planeImage from '../../images/plane.jpg';

const packsData = [
  {
    id: '1',
    title: 'Mkacha5 N°1',
    description:
      "Ce pack est conçu pour les fans qui souhaitent vivre une expérience complète et sans compromis. Profitez d’un séjour confortable avec des transferts inclus et un accès aux matchs de la Coupe du monde des Clubs 2025. Partagez une chambre triple avec vos amis et bénéficiez d'une assurance voyage pour une tranquillité totale.",
    price: '10909DT/personne',
    features: [
      "Billet d'avion Tunis - Philadelphia - Tunis",
      "Billet d'avion Philadelphia - Nashville - Philadelphia",
      "Tous les transferts en groupe Aéroport - Hotel - Aéroport",
      "Tous les transferts en groupe Hotel-Stade - Hotel",
      "Séjour dans un hotel 3*",
      "Chambre triple",
      "Ticket des matchs",
      "Assurance des voyages",
    ],
    images: [supporters, stadeImage, hotelImage, cityImage, planeImage],
  },
  {
    id: '2',
    title: 'Mkacha5 N°2',
    description:
      "Avec le Pack Mkacha5 N°2, profitez d’un confort optimal grâce à une chambre double dans un hôtel 3 étoiles. Ce pack inclut tous les transferts, les billets pour les matchs, et une assurance voyage, offrant un équilibre parfait entre luxe et convivialité.",
    price: '11820DT/personne',
    features: [
      "Billet d'avion Tunis - Philadelphia - Tunis",
      "Billet d'avion Philadelphia - Nashville - Philadelphia",
      "Tous les transferts en groupe Aéroport - Hotel - Aéroport",
      "Tous les transferts en groupe Hotel-Stade - Hotel",
      "Séjour dans un hotel 3*",
      "Chambre double",
      "Ticket des matchs",
      "Assurance des voyages",
    ],
    images: [supporters, stadeImage, hotelImage, cityImage, planeImage],
  },
  {
    id: '3',
    title: 'Mkacha5 N°3',
    description:
      "Ce pack est idéal pour les aventuriers souhaitant vivre les matchs intensément tout en profitant de prestations pratiques. Séjournez dans un hôtel 3 étoiles avec une chambre triple, transferts inclus, et bénéficiez de billets pour les matchs et d’une assurance voyage.",
    price: '9209DT/personne',
    features: [
      "Billet d'avion Tunis - Philadelphia - Tunis",
      "Tous les transferts en groupe Aéroport - Hotel - Aéroport",
      "Tous les transferts en groupe Hotel-Stade - Hotel",
      "Séjour dans un hotel 3*",
      "Chambre triple",
      "Ticket des matchs",
      "Assurance des voyages",
    ],
    images: [supporters, stadeImage, hotelImage, cityImage, planeImage],
  },
  {
    id: '4',
    title: 'Mkacha5 N°4',
    description:
      "Pour un confort supérieur, le Pack Mkacha5 N°4 propose un séjour dans un hôtel 4 étoiles avec une chambre double. Profitez des transferts inclus, des billets pour les matchs, et d’une assurance voyage pour une expérience premium.",
    price: '14991DT/personne',
    features: [
      "Billet d'avion Tunis - Philadelphia - Tunis",
      "Billet d'avion Philadelphia - Nashville - Philadelphia",
      "Tous les transferts en groupe Aéroport - Hotel - Aéroport",
      "Tous les transferts en groupe Hotel-Stade - Hotel",
      "Séjour dans un hotel 4*",
      "Chambre double",
      "Ticket des matchs",
      "Assurance des voyages",
    ],
    images: [supporters, stadeImage, hotelImage, cityImage, planeImage],
  },
  {
    id: '5',
    title: 'Mkacha5 N°5',
    description:
      "Découvrez le summum du luxe avec le Pack Mkacha5 N°5. Séjournez dans un hôtel 5 étoiles avec une chambre double, profitez des transferts inclus et des billets pour les matchs, et partez l’esprit tranquille grâce à l’assurance voyage.",
    price: '18905DT/personne',
    features: [
      "Billet d'avion Tunis - Philadelphia - Tunis",
      "Billet d'avion Philadelphia - Nashville - Philadelphia",
      "Tous les transferts en groupe Aéroport - Hotel - Aéroport",
      "Tous les transferts en groupe Hotel-Stade - Hotel",
      "Séjour dans un hotel 5*",
      "Chambre double",
      "Ticket des matchs",
      "Assurance des voyages",
    ],
    images: [supporters, stadeImage, hotelImage, cityImage, planeImage],
  },
];

const Pack = () => {
  const { id } = useParams();
  const pack = packsData.find(p => p.id === id);

  const [currentImage, setCurrentImage] = useState(0);
  const images = pack.images;

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="pack-container">
      <div className="pack-card">
        <h2>{pack.title}</h2>
        <div className="pack-content">
          <div className="image-slider">
            <img src={images[currentImage]} alt="Pack views" className="main-image" />
            <button className="slider-btn prev" onClick={prevImage}>&lt;</button>
            <button className="slider-btn next" onClick={nextImage}>&gt;</button>
            
            <div className="thumbnail-container">
              {images.map((img, index) => (
                <img 
                  key={index}
                  src={img}
                  alt={`thumbnail ${index}`}
                  className={`thumbnail ${currentImage === index ? 'active' : ''}`}
                  onClick={() => setCurrentImage(index)}
                />
              ))}
            </div>
         
          </div>
          <div className="pack-details">
            <p className="price">Prix : {pack.price}</p>
            <p className="description">{pack.description}</p>
            <ul className="features-list">
          {pack.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
          </div>
        </div>
       
        <Link to={`/reservation/${pack.id}`} className="reserve-btn">Réserver maintenant</Link> </div>
    </div>
  );
};

export default Pack;
