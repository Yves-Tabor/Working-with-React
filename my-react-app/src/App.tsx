import { createRoot } from "react-dom/client"
import Header from "../components/Header"
import Main from "../components/main"
import Footer from "../components/Footer"

const root = createRoot(document.getElementById("root") as HTMLElement)

function Page() {
    return (
        <>
            <Header />
            <Main />
            <Footer />
        </>
    )
}

root.render(
    <Page />
)
