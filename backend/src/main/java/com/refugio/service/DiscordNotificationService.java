package com.refugio.service;

import com.refugio.domain.ForumTopic;
import jakarta.enterprise.context.ApplicationScoped;
import org.eclipse.microprofile.config.inject.ConfigProperty;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.concurrent.CompletableFuture;

@ApplicationScoped
public class DiscordNotificationService {

  // Hardcoded URL for the new Forum Channel (Verified working)
  String webhookUrl = "https://discordapp.com/api/webhooks/1461845847733047397/OJqYMRJjLuXMfF0KcVjzYrICa1gyU-aUyV3I-dPL-OpAC2divssYMIUEbNmjh-GoATUQ";

  @ConfigProperty(name = "application.frontend-url", defaultValue = "http://localhost:5173")
  String frontendUrl;

  private final HttpClient httpClient;

  public DiscordNotificationService() {
    this.httpClient = HttpClient.newBuilder()
        .version(HttpClient.Version.HTTP_2)
        .connectTimeout(Duration.ofSeconds(10))
        .build();
  }

  public void sendNewTopicNotification(ForumTopic topic) {
    if (webhookUrl == null || webhookUrl.isBlank() || webhookUrl.contains("placeholder")) {
      return;
    }

    String topicUrl = frontendUrl + "/blog/forum/topic/" + topic.id;
    int color = getColorForCategory(topic.category);
    String categoryEmoji = getEmojiForCategory(topic.category);

    // Clean, Premium Format
    // 1. Thread Name is just the title.
    // 2. Embed Title uses an Emoji + "Novo Tópico" to be distinct.
    // 3. Description uses Blockquote for content preview.
    // 4. Clear Call to Action link.

    String jsonPayload = """
        {
          "thread_name": "%s",
          "embeds": [
            {
              "title": "%s %s",
              "description": "**%s**\\n\\n>>> %s\\n\\n🔗 [**Clique aqui para ver e responder!**](%s)",
              "url": "%s",
              "color": %d,
              "fields": [
                {
                  "name": "Categoria",
                  "value": "`%s`",
                  "inline": true
                },
                {
                  "name": "Autor",
                  "value": "**%s**",
                  "inline": true
                }
              ],
              "footer": {
                "text": "Refúgio dos Exilados • Forum"
              },
              "timestamp": "%s"
            }
          ]
        }
        """.formatted(
        // Thread Name (What appears in the channel list)
        escapeJson(topic.title),

        // Embed Title
        categoryEmoji,
        escapeJson(topic.title),

        // Description: Title Bolded + Content Blockquote + Link
        "Nova discussão iniciada:", // intro
        escapeJson(topic.content.length() > 250 ? topic.content.substring(0, 247) + "..." : topic.content),
        topicUrl, // Link in description

        // Embed URL (clickable title)
        topicUrl,

        color,
        topic.category,
        topic.authorName != null ? topic.authorName : "Desconhecido",
        java.time.Instant.now().toString());

    HttpRequest request = HttpRequest.newBuilder()
        .uri(URI.create(webhookUrl))
        .timeout(Duration.ofSeconds(10))
        .header("Content-Type", "application/json")
        .POST(HttpRequest.BodyPublishers.ofString(jsonPayload))
        .build();

    CompletableFuture<HttpResponse<String>> response = httpClient.sendAsync(request,
        HttpResponse.BodyHandlers.ofString());

    // Fire and forget (logging kept minimal for production)
    response.exceptionally(e -> {
      System.err.println("Error sending Discord notification: " + e.getMessage());
      return null;
    });
  }

  private int getColorForCategory(String category) {
    if (category == null)
      return 16777215; // White
    return switch (category.toUpperCase()) {
      case "BUILDS" -> 15158332; // Red/Orange
      case "GAMEPLAY" -> 3447003; // Blue
      case "ECONOMY" -> 3066993; // Green
      default -> 16753920; // Default Amber
    };
  }

  private String getEmojiForCategory(String category) {
    if (category == null)
      return "📢";
    return switch (category.toUpperCase()) {
      case "BUILDS" -> "⚔️";
      case "GAMEPLAY" -> "⚔️";
      case "ECONOMY" -> "💰";
      default -> "📢";
    };
  }

  private String escapeJson(String input) {
    if (input == null)
      return "";
    return input.replace("\\", "\\\\")
        .replace("\"", "\\\"")
        .replace("\b", "\\b")
        .replace("\f", "\\f")
        .replace("\n", "\\n")
        .replace("\r", "\\r")
        .replace("\t", "\\t");
  }
}
