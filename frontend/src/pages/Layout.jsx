import React from 'react'
import TopSection from '../components/TopSection'

function Layout({ children }) {
    return (
        <>
            <TopSection />
            {children}
        </>
    )
}

export default Layout