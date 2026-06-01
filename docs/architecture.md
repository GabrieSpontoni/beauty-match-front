# Arquitetura - beauty-match-front

## Objetivo
Base limpa para evolucao do front-end do Beauty Match com Next.js.

## Principios
- App Router com segmentacao por locale
- componentes orientados a responsabilidade unica
- testes unitarios para comportamento de UI
- contratos HTTP consumidos do backend versionado

## Modulos iniciais
- `app/[locale]`: layout, loading e home page

## Evolucao sugerida
- adicionar camada de servicos HTTP (`app/[locale]/_services`)
- adicionar autenticação
- adicionar i18n com mensagens por idioma
