# Checklista przenoszenia strony (Lovable -> GitHub Pages)

## Bledy popelnione przy AC Termica i jak ich uniknac

1. **Domena**: najpierw potwierdzic dokladna nazwe w rejestratorze (ac-termica.pl, nie a-termica.pl).
2. **HTTPS/certyfikat**: po DNS poczekac na certyfikat GitHub Pages, dopiero potem Enforce HTTPS; zweryfikowac apex i www.
3. **Favicon**: od razu dodac favicon.ico, PNG 16/32, apple-touch-icon, manifest, og:image; sprawdzic /favicon.ico na zywo.
4. **Formularz atrapa**: sprawdzic kod onSubmit - czy realnie wysyla. Test wysylki na zywo; aktywacja uslugi (FormSubmit) albo mailto jako fallback.
5. **Mapa API key**: klucze Google Maps sa ograniczone do domen; uzyc embed iframe bez klucza albo dodac nowa domene do klucza.
6. **SPA routing**: klikac menu bez odswiezania (blog, realizacje). Statyczna kopia SPA wymaga pelnej nawigacji (ac-nav-fix) albo 404.html fallback.
7. **Panel 404**: trasy serwerowe Lovable (~oauth/initiate) nie dzialaja na Pages; panel pod /panel/ musi byc statyczny i laczyc sie bezposrednio z Supabase Auth/REST.
8. **Email**: zachowac MX, ustawic przekierowanie/konto, DKIM/SPF; podmienic stary email w calej kopii; alias wysylki w Gmail.
9. **CMS publikacja**: teksty z Supabase sa w kopii statycznej z momentu kopiowania; workflow kopiowania co godzine + reczny; po kazdej kopii ponowic poprawki (panel, mapa, formularz, nawigacja, favicon).
10. **Admini**: sprawdzic admin_invites/user_roles i konta Google przed testami logowania.
11. **Konfiguracja Supabase**: URL i publishable key brac z .env projektu, nie zgadywac z bundla (Lovable Cloud proxy, nie supabase.co).
12. **Weryfikacja 2x**: strona glowna, podstrony przez menu, /panel, /auth, blog+artykul, realizacje, kontakt+mapa+formularz, favicon, HTTPS, badge Lovable.
