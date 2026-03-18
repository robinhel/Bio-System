import AiChat from "../parts/AiChat";

AiChatPage.route = {
    path: '/AiChatPage',
    menuLabel: 'AiChat',
    index: 13
};

export default function AiChatPage() {
    return <>
        <p>Har du några funderingar kring filmer vi sänder, fråga johan!</p>
        <AiChat />
    </>
}

