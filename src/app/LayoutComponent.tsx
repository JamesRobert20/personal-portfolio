'use client'

import { AnimatePresence, motion } from "framer-motion"
import { PropsWithChildren } from "react"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { AppContextProvider } from "@/contexts/appContext"

export default function LayoutComponent({ children }: PropsWithChildren) {
    return (
        <AnimatePresence>
            <motion.div className="mainLayoutContainer">
                <AppContextProvider>
                    <Navbar />
                    {children}
                    <Footer />
                </AppContextProvider>
            </motion.div>
        </AnimatePresence>
    )
}