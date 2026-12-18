import React from 'react';
import { SecHead } from '@/components/common';
import { stackTree } from '@/data';

export default function StackSection() {
  return (
    <section className="section" id="stack">
      <SecHead num="06" title="TECH ARSENAL" cmd="tree ~/stack" />

      <div className="tree">
        {stackTree.map((group) => (
          <div key={group.group} className="panel tree-group reveal in">
            <div className="panel-body">
              <div className="tree-root">{group.group}/</div>
              {group.items.map((item, idx) => {
                const isLast = idx === group.items.length - 1;
                return (
                  <div key={item} className="tree-item">
                    <span className="br">{isLast ? '└── ' : '├── '}</span>
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
