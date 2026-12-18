import React from 'react';
import { SecHead, PanelBar } from '@/components/common';
import { blogNotes } from '@/data';

export default function BlogSection() {
  return (
    <section className="section" id="blog">
      <SecHead
        num="09"
        title="LATEST WRITING & DEFECT NOTES"
        cmd="tail -f ~/notes/defect-log.txt"
      />

      <div className="panel reveal in">
        <PanelBar title="posts.log — // QA Notes & Edge-Case Insights" />
        <div className="panel-body">
          {blogNotes.map((post, idx) => (
            <div key={idx} className="post">
              <span className="post-date">{post.date}</span>
              <div className="post-main">
                <span className="post-title">{post.title}</span>
                <span className="post-brief">{post.brief}</span>
              </div>
              <span className="post-src">{post.src}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
