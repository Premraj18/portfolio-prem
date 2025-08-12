import { motion } from 'framer-motion'
import data from '../utils/data'

export default function Home() {
  return (
    <section id="home" className="section">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <h1 className="h1">Hi, I'm <span className="text-brand-400">Prem Raj Prasad</span></h1>
          <p className="text-neutral-300 leading-relaxed">
            Web developer focused on building fast, accessible and delightful experiences.
            Skilled in React, Node.js, Tailwind, and modern JS tooling.
          </p>
          <div className="flex gap-3 flex-wrap">
            <a href="mailto:premrajprasad18@gmail.com" className="badge">Email</a>
            <a href="tel:+919153338951" className="badge">Call</a>
            <a href={data.links.github} className="badge" target="_blank" rel="noreferrer">GitHub</a>
            <a href={data.links.linkedin} className="badge" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={data.links.leetcode} className="badge" target="_blank" rel="noreferrer">LeetCode</a>
          </div>
        </div>
        <div className="md:justify-self-end">
          <div className="relative">
            <div className="absolute inset-0 blur-3xl rounded-full bg-brand-700/20"></div>
            <div className="relative card w-full md:w-[420px]">
              <div className="space-y-2">
                <p className="text-sm text-neutral-400">Current</p>
                <p className="text-lg">B.Tech Electrical Engineering @ NIT Jamshedpur</p>
                <p className="text-neutral-400">CGPA: 8.18</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
