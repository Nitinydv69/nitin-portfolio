
import { motion } from 'motion/react'

const nodes = [
  [50, 8], [22, 23], [77, 25], [8, 48], [39, 43],
  [63, 48], [91, 56], [27, 73], [51, 82], [76, 77],
  [44, 60], [12, 88], [93, 14], [61, 10],
]

const edges = [
  [0, 1], [0, 2], [0, 13], [1, 3], [1, 4],
  [2, 4], [2, 5], [2, 12], [3, 7], [4, 5],
  [4, 10], [5, 6], [5, 8], [5, 13], [6, 9],
  [7, 8], [7, 11], [8, 9], [8, 10], [9, 12],
  [10, 7], [10, 13],
]

export default function NetworkVisual() {
  return (
    <div className="network-visual">
      <div className="network-glow" />

      <svg viewBox="0 0 100 100" className="network-svg">
        {edges.map(([a, b], i) => (
          <motion.line
            key={`${a}-${b}`}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke="rgba(184,243,107,0.3)"
            strokeWidth="0.22"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: i * 0.045 }}
          />
        ))}

        {nodes.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 1.1 : 0.65}
            fill={i % 3 === 0 ? '#B8F36B' : '#8DA7FF'}
            animate={{ scale: [1, 1.25, 1], opacity: 1 }}
            transition={{
              scale: { duration: 3 + i * 0.2, repeat: Infinity },
              opacity: { duration: 0.5, delay: i * 0.08 },
            }}
          />
        ))}
      </svg>

      <span className="network-label label-top">CONNECTED SYSTEMS</span>
      <span className="network-label label-bottom">NODES / 014</span>
    </div>
  )
}
