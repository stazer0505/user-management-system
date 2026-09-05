export default function ApplicationLogo(props) {
    return (
        <img
            {...props}
            src="/cropped-dssc-logo.jpeg"
            alt="App Logo"
            className={`h-9 w-auto object-contain ${props.className || ''}`}
        />
    );
}