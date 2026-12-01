(() => {
  'use strict';

  const controls = document.getElementById('blog-order-controls');
  const order = document.getElementById('blog-order');
  const topicView = document.getElementById('technical-by-topic');
  const dateView = document.getElementById('technical-by-date');
  const dateList = dateView.querySelector('.research-post-list');
  const weekList = document.querySelector('#weekly-briefings .archive-list');
  const topics = [...topicView.querySelectorAll('.research-topic')];

  function readEntries(list) {
    return [...list.children].map(item => ({
      item,
      list,
      date: item.querySelector('time[datetime]')?.dateTime ?? '',
    }));
  }

  const technical = topics.flatMap(topic => readEntries(topic.querySelector('.research-post-list')));
  const weekly = readEntries(weekList);

  function byDate(entries, oldestFirst) {
    return [...entries].sort((a, b) => {
      if (!a.date || !b.date) return Number(!a.date) - Number(!b.date);
      return oldestFirst ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
    });
  }

  function applyOrder() {
    const byTopic = order.value === 'topic';
    const oldestFirst = order.value === 'oldest';
    if (byTopic) {
      technical.forEach(({ item, list }) => list.append(item));
    } else {
      dateList.append(...byDate(technical, oldestFirst).map(({ item }) => item));
    }

    weekList.append(...byDate(weekly, oldestFirst).map(({ item }) => item));
    topicView.hidden = !byTopic;
    dateView.hidden = byTopic;
  }

  // Back/forward navigation to a topic should restore its reading path.
  window.addEventListener('hashchange', () => {
    const topic = topics.find(section => window.location.hash === '#' + section.id);
    if (!topic || order.value === 'topic') return;
    order.value = 'topic';
    applyOrder();
    topic.scrollIntoView();
  });

  order.addEventListener('change', applyOrder);
  order.value = 'topic';
  applyOrder();
  controls.hidden = false;
})();
