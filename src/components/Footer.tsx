export default function Footer() {
  return (
    <footer className="flex bottom-0 justify-center text-center text-gray-400 text-sm">
      &copy; {new Date().getFullYear()} ShortLink. All rights reserved.
    </footer>
  );
}
