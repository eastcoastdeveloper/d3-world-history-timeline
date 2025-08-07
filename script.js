const events = [
  // { date: new Date(-753, 0, 1), name: "Founding of Rome" },
  { date: new Date(0, 0, 1), name: 'Birth of Christ' },
  { date: new Date(476, 0, 1), name: 'Fall of Rome' },
  { date: new Date(1066, 0, 1), name: 'Norman Conquest' },
  { date: new Date(1492, 0, 1), name: 'Columbus Reaches Americas' },
  { date: new Date(1776, 6, 4), name: 'US Independence' },
  { date: new Date(1914, 6, 28), name: 'Start of WWI' },
  { date: new Date(1939, 8, 1), name: 'Start of WWII' },
  { date: new Date(1969, 6, 20), name: 'Moon Landing' },
  { date: new Date(1989, 10, 9), name: 'Fall of Berlin Wall' },
  { date: new Date(2001, 8, 11), name: '9/11 Attacks' },
  { date: new Date(2020, 2, 11), name: 'COVID-19 Declared' },
];

const svg = d3.select('#timeline');
const width = parseInt(svg.style('width'));
const height = parseInt(svg.style('height'));
const margin = { top: 20, right: 20, bottom: 40, left: 20 };
const innerHeight = height - margin.top - margin.bottom;

// Scales
const timeScale = d3
  .scaleTime()
  .domain(d3.extent(events, (d) => d.date))
  .range([margin.left, width - margin.right]);

// Axis
const xAxis = d3
  .axisBottom(timeScale)
  .ticks(d3.timeYear.every(200))
  .tickFormat(d3.timeFormat('%Y'));

svg
  .append('g')
  .attr('transform', `translate(0, ${height - margin.bottom})`)
  .call(xAxis);

// Event lines and circles
svg
  .selectAll('.event-line')
  .data(events)
  .enter()
  .append('line')
  .attr('class', 'event-line')
  .attr('x1', (d) => timeScale(d.date))
  .attr('x2', (d) => timeScale(d.date))
  .attr('y1', height - margin.bottom)
  .attr('y2', height - margin.bottom - 40);

svg
  .selectAll('.event-circle')
  .data(events)
  .enter()
  .append('circle')
  .attr('class', 'event-circle')
  .attr('cx', (d) => timeScale(d.date))
  .attr('cy', height - margin.bottom - 45)
  .attr('r', 5);

// Event labels
svg
  .selectAll('.event-label')
  .data(events)
  .enter()
  .append('text')
  .attr('class', 'event-label')
  .attr('x', (d) => timeScale(d.date))
  .attr('y', height - margin.bottom - 60)
  .text((d) => d.name)
  .attr(
    'transform',
    (d) => `rotate(-30, ${timeScale(d.date)}, ${height - margin.bottom - 60})`
  );
