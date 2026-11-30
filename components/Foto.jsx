import Paesaggio from './Paesaggio';

export default function Foto({ src, alt = '', scena, parallasse = false, priorita = false }) {
  return (
    <div className="foto">
      <div className="foto-dentro" data-par={parallasse ? 90 : undefined}>
        {src
          ? <img src={src} alt={alt} loading={priorita ? 'eager' : 'lazy'} />
          : <Paesaggio scena={scena} />}
      </div>
      {!src && <span className="provvisoria">Foto in arrivo</span>}
    </div>
  );
}
