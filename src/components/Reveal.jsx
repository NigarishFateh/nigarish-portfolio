import { useInView } from '../hooks/useInView'

export default function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  const [ref, isInView] = useInView()

  return (
    <Tag
      ref={ref}
      className={`reveal ${isInView ? 'is-visible' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  )
}
