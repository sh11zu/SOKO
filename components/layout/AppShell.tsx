import { MeshBackground } from './MeshBackground'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

interface AppShellProps {
  children: React.ReactNode
  topbarAction?: React.ReactNode
}

export function AppShell({ children, topbarAction }: AppShellProps) {
  return (
    <div className="relative flex h-screen overflow-hidden" style={{ background: '#09090f' }}>
      {/* Animated mesh background */}
      <MeshBackground />

      {/* App shell (above canvas) */}
      <div className="relative z-10 flex w-full h-full">
        <Sidebar />

        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
          <Topbar action={topbarAction} />
          <main className="flex-1 overflow-y-auto scrollbar-thin p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
