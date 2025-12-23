import os
from playwright.async_api import async_playwright


async def extrair_facta():
    try:
        os.makedirs("downloads/dados", exist_ok=True)

        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            page = await browser.new_page()

            await page.goto("https://sidra.ibge.gov.br/")
            await page.click(".lupa-li")

            await page.wait_for_selector("#sidra-pesquisa-lg")

            await page.fill(
                '#sidra-pesquisa-lg input[placeholder="pesquisar"]',
                "1209"
            )

            await page.click(
                '#sidra-pesquisa-lg button[class="btn btn-default"]'
            )

            await page.wait_for_selector(".editor-panels")

            await page.locator(
                'button[data-cmd="desmarcarTudo"]'
            ).nth(1).click()

            await page.click(
                '.lv-block .lv-data .item-lista[data-indice="12"] '
                '.sidra-check .sidra-toggle'
            )
            await page.click(
                '.lv-block .lv-data .item-lista[data-indice="13"] '
                '.sidra-check .sidra-toggle'
            )

            await page.click(
                '#wrapper-arvore #arvore-niveis #arvore-355e-1 '
                '.item-arvore .nome-arvore .sidra-check .sidra-toggle'
            )
            await page.click(
                '#wrapper-arvore #arvore-niveis #arvore-435e-1 '
                '.item-arvore .nome-arvore .sidra-check .sidra-toggle'
            )

            await page.click("#botao-downloads")
            await page.wait_for_selector("#modal-downloads")

            await page.fill(
                '#download-form .tabela-opcoes input[placeholder="tabela1209"]',
                "populacao_60mais_1209"
            )

            await page.select_option(
                '#download-form .tabela-opcoes .select-formato-arquivo',
                value="br.csv"
            )

            async with page.expect_download() as download_info:
                await page.click(".div-download-button #opcao-downloads")

            download = await download_info.value
            file_path = "downloads/dados/populacao_60mais_1209.csv"
            await download.save_as(file_path)

            await browser.close()

            return {
                "status": "success",
                "file": file_path
            }

    except Exception as error:
        return {
            "status": "error",
            "message": str(error)
        }
