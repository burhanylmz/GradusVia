import {
  Brain,
  ArrowRight,
  Package,
  DollarSign, // Hatalı 'DollarSignCircle' ikonu 'DollarSign' olarak düzeltildi.
  Map,
  Building,
  Rss,
  Briefcase,
  HelpCircle,
  Mail,
  Shield,
} from 'lucide-react';

const links = {
  ürün: [
    { href: '#features', text: 'Özellikler', icon: Package },
    { href: '#pricing', text: 'Fiyatlandırma', icon: DollarSign }, // Hatalı ikon adı burada da düzeltildi.
    { href: '#', text: 'Yol Haritası', icon: Map },
  ],
  şirket: [
    { href: '#', text: 'Hakkımızda', icon: Building },
    { href: '#', text: 'Blog', icon: Rss },
    { href: '#', text: 'Kariyer', icon: Briefcase },
  ],
  destek: [
    { href: '#', text: 'Yardım Merkezi', icon: HelpCircle },
    { href: '#', text: 'İletişim', icon: Mail },
    { href: '#', text: 'Gizlilik', icon: Shield },
  ],
};

const FooterLink = ({ href, text, icon: Icon, navigateTo, id }) => {
  const handleClick = (e) => {
    if (href.startsWith('#') && href.length > 1) {
      e.preventDefault();
      navigateTo('home', id);
    }
  };

  return (
    <li>
      <a
        href={href}
        onClick={handleClick}
        className="flex items-center gap-3 group transition-all duration-300 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 hover:translate-x-2"
      >
        <ArrowRight
          size={16}
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-purple-600 dark:text-purple-400"
        />
        <Icon
          size={16}
          className="transition-colors group-hover:text-purple-600 dark:group-hover:text-purple-400"
        />
        <span>{text}</span>
      </a>
    </li>
  );
};

export default function Footer({ navigateTo }) {
  return (
    <footer
      id="pricing"
      className="py-12 px-6 bg-gray-100 dark:bg-black/30 border-t border-gray-300 dark:border-purple-500/20"
    >
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                GradusVia
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Yapay zeka destekli hayat boyu öğrenme koçu
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">
              Ürün
            </h4>
            <ul className="space-y-3">
              {links.ürün.map((link) => (
                <FooterLink
                  key={link.text}
                  href={link.href}
                  text={link.text}
                  icon={link.icon}
                  navigateTo={navigateTo}
                  id={link.href.substring(1)}
                />
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">
              Şirket
            </h4>
            <ul className="space-y-3">
              {links.şirket.map((link) => (
                <FooterLink
                  key={link.text}
                  href={link.href}
                  text={link.text}
                  icon={link.icon}
                  navigateTo={navigateTo}
                  id={link.href.substring(1)}
                />
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900 dark:text-white">
              Destek
            </h4>
            <ul className="space-y-3">
              {links.destek.map((link) => (
                <FooterLink
                  key={link.text}
                  href={link.href}
                  text={link.text}
                  icon={link.icon}
                  navigateTo={navigateTo}
                  id={link.href.substring(1)}
                />
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 dark:border-purple-500/20 pt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>© 2024 GradusVia. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}