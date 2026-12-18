import { D } from '@/data';

export function SecHead({ num, title, cmd }) {
  return (
    <div className="sec-head reveal in">
      <div className="sec-num">{num} /</div>
      <h2 className="sec-title">{title}</h2>
      <div className="cmd">
        <span className="p">{D.handle}@<b>{D.host}</b>:~$</span> {cmd}
      </div>
    </div>
  );
}

export function PanelBar({ title }) {
  return (
    <div className="panel-bar">
      <span className="dots" aria-hidden="true">
        <i /><i /><i />
      </span>
      <span>{title}</span>
    </div>
  );
}
