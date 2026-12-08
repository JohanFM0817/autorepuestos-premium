<?xml version='1.0' encoding='UTF-8'?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0">
  <xsl:output method="html" encoding="UTF-8"/>
  <xsl:template match="/">
    <div class="products">
      <xsl:for-each select="catalogo/producto">
        <article class="product" data-category="{categoria}" data-name="{nombre}">
          <img src="{imagen}" alt="{nombre}" width="320" height="230"/>
          <div class="product-body">
            <small><xsl:value-of select="categoria"/> · <xsl:value-of select="@id"/></small>
            <h2>
              <xsl:value-of select="nombre"/>
            </h2>
            <p>
              <xsl:value-of select="descripcion"/>
            </p>
            <strong>RD$ <xsl:value-of select="format-number(precio, '#,##0')"/></strong>
            <a class="button outline" href="contact.html?producto={@id}">Consultar</a>
          </div>
        </article>
      </xsl:for-each>
    </div>
  </xsl:template>
</xsl:stylesheet>
